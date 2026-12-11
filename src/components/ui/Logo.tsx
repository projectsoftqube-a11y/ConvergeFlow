import { Photo } from "@/components/ui/Photo";

/**
 * Brand wordmark. `tone="light"` is the white-text version for dark grounds.
 * Served as 400/600px AVIF or WebP copies of the 1024px PNG (action plan D3);
 * swap in an SVG here once the vector file is supplied.
 */
export function Logo({ tone = "dark", width = 176, priority = false }: { tone?: "dark" | "light"; width?: number; priority?: boolean }) {
  const src = tone === "light" ? "/assets/logos/convergeflow-dark.png" : "/assets/logos/convergeflow-light.png";
  return <Photo src={src} alt="ConvergeFlow" width={1024} height={177} priority={priority} sizes={`${width}px`} style={{ width, height: "auto" }} />;
}
