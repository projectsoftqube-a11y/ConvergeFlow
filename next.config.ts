import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The SEO package specifies every route with a trailing slash (e.g. /services/).
  trailingSlash: true,
  // Next 16 only serves listed qualities; 85 keeps the 4K stage photos crisp.
  // No Vercel image optimisation (a paid allowance on the Hobby plan that answers 402 once used up,
  // leaving every next/image blank). Instead a custom loader serves WebP copies made ahead of time
  // by scripts/resize-images.mjs, sized to the space each image fills (src/lib/imageLoader.ts).
  images: { loader: "custom", loaderFile: "./src/lib/imageLoader.ts", qualities: [75, 85] },
  // Files in public/ default to `max-age=0`, so every visit re-checks every image (action plan D1).
  // Their names carry no content hash (a replaced photo keeps its name), so they are cached for a
  // day and served from cache while refreshing in the background for a week after that, rather
  // than marked immutable. /og/ holds the social sharing image (D1a).
  async headers() {
    const cache = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];
    return [
      { source: "/assets/:path*", headers: cache },
      { source: "/og/:path*", headers: cache },
    ];
  },
  experimental: {
    // Remind about (and `next upgrade --agent` defaults to) security fixes for the installed version.
    agentUpgrade: "security",
  },
};

export default nextConfig;
