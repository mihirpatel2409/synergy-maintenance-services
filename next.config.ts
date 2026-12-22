import type { NextConfig } from "next";

const pages = process.env.GITHUB_PAGES === "1";

const nextConfig: NextConfig = {
  // Smaller production image for Docker (copies .next/standalone).
  // GitHub Pages is a static host, so that build exports HTML instead.
  // The custom domain serves from the site root, so this build has no folder prefix.
  output: pages ? "export" : "standalone",
  ...(pages
    ? {
        trailingSlash: true,
        distDir: ".next-pages",
      }
    : {}),
  reactStrictMode: true,
  poweredByHeader: false,
  ...(pages
    ? {}
    : {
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
      }),
  images: {
    ...(pages
      ? {
          loader: "custom" as const,
          loaderFile: "./image-loader.js",
        }
      : {}),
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
