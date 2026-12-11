import type { NextConfig } from 'next';

const shareOrigin = process.env.PORTAL_SHARE_ORIGIN;
const nextConfig: NextConfig = {
  typedRoutes: true,
  poweredByHeader: false,
  ...(shareOrigin ? { allowedDevOrigins: [new URL(shareOrigin).hostname] } : {}),
  headers() {

    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), geolocation=(), microphone=(self)' },
        ],
      },
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "default-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; sandbox",
          },
        ],
      },
    ];

  },
};
export default nextConfig;
