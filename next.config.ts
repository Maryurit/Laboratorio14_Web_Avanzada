import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    turbopackUseSystemTlsCerts: false,
  },
  images: {
    unoptimized: true,  // ← Esto es clave
    domains: ['images.unsplash.com', 'plus.unsplash.com'],
  },
};

export default nextConfig;