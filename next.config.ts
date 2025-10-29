/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Simple allow-list:
    domains: ['cdn.sanity.io'],

    // (Recommended) remotePatterns gives you tighter control:
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/images/**', // Sanity image CDN path
      },
    ],
  },
}

module.exports = nextConfig
