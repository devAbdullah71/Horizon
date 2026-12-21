import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ['image/avif', 'image/webp'] },
  // Tree-shake the large animation / 3D packages per import.
  experimental: { optimizePackageImports: ['motion'] },
};

export default nextConfig;
