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
  experimental: {
    // Remind about (and `next upgrade --agent` defaults to) security fixes for the installed version.
    agentUpgrade: "security",
  },
};

export default nextConfig;
