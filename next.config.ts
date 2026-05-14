import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
      },
      {
        protocol: "http",
        hostname: "192.168.1.5",
        port: "8000",
      },
      {
        protocol: "https",
        hostname: "*.realestate.sourng.com",
      },
    ],
    dangerouslyAllowSVG: true,
    unoptimized: true,
  },
  allowedDevOrigins: ["192.168.1.5"],
};

export default nextConfig;
