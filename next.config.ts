import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    cacheComponents: true,
    cacheLife: {
      twentySec: {
        stale: 60 * 60, 
        revalidate: 60 * 20, 
        expire: 60 * 60, 
      },
    },
  },
};

export default nextConfig;
