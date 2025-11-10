// next.config.ts
import type { NextConfig } from 'next'
// ⛔️ Eemalda: import Critters from 'critters-webpack-plugin'
// ⛔️ Eemalda: import type { Configuration } from 'webpack'

const nextConfig: NextConfig = {
  images: {
    domains: ['cdn.sanity.io'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/images/**',
      },
    ],
  },
  experimental: {
    optimizeCss: true,
  },
  webpack(config, { dev, isServer }) {
    // ⛔️ Eemalda kogu Critters ploki – ära lisa ühtegi pluginat siia
    return config
  },
}

export default nextConfig
