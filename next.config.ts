import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // the services page was folded into the home page
  async redirects() {
    return [{ source: "/services", destination: "/#services", permanent: true }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
