// Usage: node scripts/web-vitals.mjs <url> [<url> ...]
// Loads each URL in headless Chrome under Lighthouse-like mobile conditions
// (412x823 @1.75x, slow 4G: 150 ms RTT / 1.6 Mbps down, CPU slowed 4x) and
// reports FCP, LCP, CLS, total blocking time (long tasks over 50 ms after FCP)
// and bytes transferred. Not a Lighthouse score; the same raw measures.
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const urls = process.argv.slice(2);
const chrome = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const port = 9334;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const observer = `
  window.__v = { lcp: 0, cls: 0, fcp: 0, long: [] };
  new PerformanceObserver((l) => { for (const e of l.getEntries()) { window.__v.lcp = e.startTime; window.__v.lcpWhat = [e.element ? e.element.tagName + "." + String(e.element.className).split(" ")[0] : "?", e.url || "(text)"]; } }).observe({ type: "largest-contentful-paint", buffered: true });
  window.__v.shifts = [];
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) { window.__v.cls += e.value; window.__v.shifts.push([Math.round(e.startTime), +e.value.toFixed(3), (e.sources || []).map((s) => s.node ? (s.node.className && typeof s.node.className === "string" ? s.node.tagName + "." + s.node.className.split(" ")[0] : s.node.nodeName) : "?").join(",")]); } }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.name === "first-contentful-paint") window.__v.fcp = e.startTime; }).observe({ type: "paint", buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__v.long.push([e.startTime, e.duration]); }).observe({ type: "longtask", buffered: true });
`;

for (const url of urls) {
  const profile = mkdtempSync(join(tmpdir(), "vitals-"));
  const proc = spawn(chrome, ["--headless=new", "--disable-gpu", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    await sleep(200);
    try {
      target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
    } catch {}
  }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let id = 0;
  const pending = new Map();
  let bytes = 0;
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m);
      pending.delete(m.id);
    } else if (m.method === "Network.loadingFinished") bytes += m.params.encodedDataLength;
  });
  const send = (method, params = {}) => new Promise((r) => { const n = ++id; pending.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });

  await send("Network.enable");
  await send("Network.setCacheDisabled", { cacheDisabled: true });
  await send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
  await send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await send("Emulation.setDeviceMetricsOverride", { width: 412, height: 823, deviceScaleFactor: 1.75, mobile: true });
  await send("Page.enable");
  await send("Page.addScriptToEvaluateOnNewDocument", { source: observer });
  await send("Page.navigate", { url });
  await sleep(20000);
  const r = await send("Runtime.evaluate", {
    expression: "(() => { const v = window.__v; const u = v.lcpWhat && v.lcpWhat[1]; const t = u && performance.getEntriesByName(u)[0]; if (t) v.lcpRes = [t.requestStart || t.startTime, t.responseEnd]; return JSON.stringify(v); })()",
    returnByValue: true,
  });
  const v = JSON.parse(r.result.result.value);
  const tbt = v.long.filter(([s]) => s >= v.fcp).reduce((t, [, d]) => t + Math.max(0, d - 50), 0);
  console.log(`${url.padEnd(62)} FCP ${(v.fcp / 1000).toFixed(1)}s  LCP ${(v.lcp / 1000).toFixed(1)}s  CLS ${v.cls.toFixed(3)}  TBT ${Math.round(tbt)}ms  ${(bytes / 1024).toFixed(0)} KB`);
  if (v.cls > 0.05) console.log("   shifts:", JSON.stringify(v.shifts.filter((s) => s[1] > 0.005)));
  if (process.env.DETAIL && v.lcpWhat) {
    const [el, src] = v.lcpWhat;
    console.log(`   LCP element: ${el} ${src}`);
    if (v.lcpRes) console.log(`   LCP image: requested ${Math.round(v.lcpRes[0])} ms, loaded ${Math.round(v.lcpRes[1])} ms`);
  }
  if (process.env.LONG) console.log("   long tasks:", JSON.stringify(v.long.filter(([, d]) => d > 150).map(([start, d]) => [Math.round(start), Math.round(d)])));
  ws.close();
  proc.kill();
  await sleep(800);
}
