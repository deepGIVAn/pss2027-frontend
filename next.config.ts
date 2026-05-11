import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "in-previewenginepublic.nimbuspop.com",
        pathname: "/image/**",
      },
    ],
  },
  output: "standalone",
};

export default nextConfig;
