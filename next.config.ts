import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Smaller production image for Docker (copies .next/standalone).
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/services/floor-scrubbing",
        destination: "/services/industrial-sweeping-and-scrubbing",
        permanent: true,
      },
      {
        source: "/services/high-rise-cleaning",
        destination: "/services/window-cleaning",
        permanent: true,
      },
      {
        source: "/industries/government",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/services/government-buildings",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/bus-depots",
        destination: "/services/rail-and-transport",
        permanent: true,
      },
      {
        source: "/services/tram-cleaning",
        destination: "/services/rail-and-transport",
        permanent: true,
      },
      {
        source: "/services/transport-cleaning",
        destination: "/services/rail-and-transport",
        permanent: true,
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
