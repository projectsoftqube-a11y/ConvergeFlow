import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The SEO package specifies every route with a trailing slash (e.g. /services/).
  trailingSlash: true,
  // Next 16 only serves listed qualities; 85 keeps the 4K stage photos crisp.
  // Serve /public images as they are: Vercel image optimisation is a paid allowance on the Hobby plan
  // and answers 402 once it is used up, which leaves every next/image blank.
  images: { unoptimized: true, qualities: [75, 85] },
  experimental: {
    // Remind about (and `next upgrade --agent` defaults to) security fixes for the installed version.
    agentUpgrade: "security",
  },
};

export default nextConfig;
