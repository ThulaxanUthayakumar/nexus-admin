import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Turbopack disabled to avoid catchall route conflicts
  experimental: {},
};

export default nextConfig;
