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
  // Files in public/ default to `max-age=0`, so every visit re-checks every photo (action plan D1).
  // The sized copies in the versioned photo and brochure folders are never replaced in place (a
  // changed photo gets a new name or a new folder version, see scripts/resize-images.mjs), so they
  // are cached for a year. Everything else under /assets/ (logos, originals) is cached for a day and
  // refreshed in the background for a week after that. When two rules match, the later one wins.
  async headers() {
    return [
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
      { source: "/assets/photos/v2/w/:file", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/assets/resources/v3/w/:file", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
  experimental: {
    // Remind about (and `next upgrade --agent` defaults to) security fixes for the installed version.
    agentUpgrade: "security",
  },
};

export default nextConfig;
