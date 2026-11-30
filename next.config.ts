import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      // Portfolio screenshots on the current live site (see lib/assets.ts to self-host them)
      { protocol: 'https', hostname: 'webdesignspectrum.com', pathname: '/images/**' },
      // AI-generated About image (Higgsfield). Download and move to /public before launch.
      { protocol: 'https', hostname: 'd8j0ntlcm91z4.cloudfront.net' },
    ],
  },
};

export default nextConfig;
