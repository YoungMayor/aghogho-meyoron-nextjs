import type { NextConfig } from 'next';
import '@/lib/env/client';

const RESUME = '/Aghogho-Meyoron-Resume.pdf';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com', pathname: '/meyoron-aghogho/**' },
      { protocol: 'https', hostname: 'cdn.jsdelivr.net' },
      { protocol: 'https', hostname: 'cdn.simpleicons.org' },
    ],
    formats: ['image/avif', 'image/webp'],
  },

  /*
   * The site once sent /profile.json to /profile/json for good, and browsers remember that.
   * So the old address has to answer with the file. Sending it back would loop.
   */
  async rewrites() {
    return ['json', 'xml', 'yaml'].map((format) => ({
      source: `/profile/${format}`,
      destination: `/profile.${format}`,
    }));
  },

  /* Pages of the previous site */
  async redirects() {
    return [
      { source: '/projects', destination: '/#work', permanent: false },
      { source: '/projects/:slug', destination: '/#work', permanent: false },
      { source: '/books', destination: '/#book', permanent: false },
      { source: '/careers/:path*', destination: '/#experience', permanent: false },
      { source: '/contact', destination: '/#contact', permanent: false },
      { source: '/mentorship', destination: '/#contact', permanent: false },
      { source: '/resume', destination: RESUME, permanent: false },
      { source: '/mcp', destination: '/', permanent: false },
    ];
  },

  async headers() {
    return [
      {
        source: '/sw.js',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
        ],
      },
    ];
  },
};

export default nextConfig;
