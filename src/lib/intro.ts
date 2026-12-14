import type { gsap } from "gsap";

/*
 * Hero intros. There is no loading screen: it held every page for at least
 * 2.2s and, with the hero copy hidden until the intro played, put Largest
 * Contentful Paint (LCP) around 5s on mobile, so it was removed (SEO
 * verification, D4a).
 *
 * useMotion sets the mode around each setup call (synchronously), so
 * playIntro() inside it knows whether its component came from the server HTML
 * (a full page load) or was rendered in the browser (a client-side navigation).
 */
let mode: "play" | "settle" = "play";

export function withIntroMode<T>(next: "play" | "settle", run: () => T): T {
  const prev = mode;
  mode = next;
  try {
    return run();
  } finally {
    mode = prev;
  }
}

/**
 * Starts a hero intro timeline. On a full page load the hero is already on
 * screen from the server HTML, and is what LCP measures, so the timeline jumps
 * straight to its end state in the same task it was built in: nothing is ever
 * hidden or repainted (the CSS rise in globals.css gives the copy its motion).
 * After a client-side navigation, which LCP does not measure, the full intro
 * plays. Returns a cancel function for the caller's cleanup.
 */
export function playIntro(tl: gsap.core.Timeline) {
  if (mode === "settle") tl.progress(1);
  else tl.play();
  return () => {};
}
