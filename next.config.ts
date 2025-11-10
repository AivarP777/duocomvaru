import type { NextConfig } from 'next'
import Critters from 'critters-webpack-plugin'
import type { Configuration } from 'webpack'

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
    optimizeCss: true, // jätame sisse – aitab CSS bundlimisel
  },
  webpack(config: Configuration, { dev, isServer }: { dev: boolean; isServer: boolean }) {
    // Lisa Critters ainult prod client buildi (HTML väljundisse)
    if (!dev && !isServer) {
      (config.plugins ??= []).push(
        new Critters({
          // ✅ kehtivad valikud:
          preload: 'swap',      // genereerib preload+onload swap mustri
          compress: true,       // minify inline CSS
          pruneSource: true,    // eemalda dubleeritud reeglid allikfailidest
          inlineFonts: false,   // next/font juba teeb õigesti
          preloadFonts: true,   // kui sul on <link rel="preload" as="font"> kasutus
          logLevel: 'silent',   // vähendab buildilogide müra
          // inlineThreshold: 10240, // (soovi korral) inline limiit baitides
          // mergeStylesheets: true, // (soovi korral) ühendab väikesed css’d
        })
      )
    }
    return config
  },
}

export default nextConfig
