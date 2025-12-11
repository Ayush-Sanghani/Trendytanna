import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    domains: ["localhost"], // Add your image domains here
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.amazonaws.com", // For S3 or similar
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "2mb",
    },
  },
};

export default nextConfig;
