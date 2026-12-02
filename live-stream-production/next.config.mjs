import path from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const isCapacitorBuild = process.env.CAPACITOR_BUILD === "true";
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  ...(isCapacitorBuild ? { output: "export" } : {}),
  turbopack: {
    root: projectRoot,
  },
  typedRoutes: false,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/experience",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/experience/:path*",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/attendee-dashboard",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/giving",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/buy-seeds",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/prayer",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/program",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/story",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/updates",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/exclusive",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/seeds/:path*",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/dashboard/countdown",
        destination: "/countdown",
        permanent: false,
      },
      {
        source: "/contact",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/email-gate/attendee",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/email-gate/login",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/email-gate/signup",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/email-gate/guest",
        destination: "/live",
        permanent: true,
      },
      {
        source: "/ops/simplified",
        destination: "/studio",
        permanent: true,
      },
      {
        source: "/ops/production-dashboard",
        destination: "/studio",
        permanent: false,
      },
      {
        source: "/ops/production-dashboard/:path*",
        destination: "/studio",
        permanent: false,
      },
      {
        source: "/ops/live-hub",
        destination: "/studio",
        permanent: false,
      },
      {
        source: "/ops/live-hub/:path*",
        destination: "/studio",
        permanent: false,
      },
      {
        source: "/ops",
        destination: "/studio",
        permanent: false,
      },
      {
        source: "/ops/:path*",
        destination: "/studio",
        permanent: false,
      },
    ];
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
