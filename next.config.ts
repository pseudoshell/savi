import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Isolates verification builds from the live dev server's compiled assets.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    localPatterns: [
      { pathname: '/assets/ads/**', search: '' },
      { pathname: '/assets/ads/250mlsavi.jpg', search: '?v=2' },
      { pathname: '/assets/ads/heroimg.jpg', search: '?v=2' },
    ],
  },
  output: 'standalone',
  transpilePackages: ['motion'],
};

export default nextConfig;
