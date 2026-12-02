import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: '/packages', destination: '/#pricing', permanent: false }];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      // Portfolio screenshots on the current live site (see lib/assets.ts to self-host them)
      { protocol: 'https', hostname: 'webdesignspectrum.com', pathname: '/images/**' },
    ],
  },
};

export default nextConfig;
