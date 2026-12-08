import { createVanillaExtractPlugin } from '@vanilla-extract/next-plugin'
import type { NextConfig } from 'next'
import type { Configuration } from 'webpack'

const withVanillaExtract = createVanillaExtractPlugin()

function connectSources(): string {
  const sources = new Set(["'self'", 'https://api.clat.co.kr', 'https://*.tosspayments.com'])
  const api = process.env.NEXT_PUBLIC_API_URL
  if (api) {
    try {
      sources.add(new URL(api).origin)
    } catch {
      // 잘못된 주소는 CSP에 넣지 않는다.
    }
  }
  if (process.env.NODE_ENV !== 'production') sources.add('http://localhost:3001')
  return [...sources].join(' ')
}

function contentSecurityPolicy(): string {
  const connect = connectSources()
  const scriptEval = process.env.NODE_ENV === 'production' ? '' : " 'unsafe-eval'"
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${scriptEval} https://*.tosspayments.com`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: https://api.clat.co.kr${process.env.NODE_ENV === 'production' ? '' : ' http://localhost:3001'}`,
    "font-src 'self' data:",
    `connect-src ${connect}`,
    "frame-src https://*.tosspayments.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https://*.tosspayments.com",
    "frame-ancestors 'self'",
  ].join('; ')
}

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy() },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Access-Control-Allow-Origin', value: 'https://clat.co.kr' },
]

const nextConfig: NextConfig = {
  turbopack: {},
  webpack(config: Configuration) {
    config.module!.rules!.push({
      test: /\.svg$/,
      exclude: /logo/,
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            svgoConfig: {
              plugins: [
                {
                  name: 'removeDimensions',
                },
              ],
            },
          },
        },
      ],
    })

    // 로고 별도 처리
    config.module!.rules!.push({
      test: /\.svg$/,
      include: /logo/,
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            svgoConfig: {
              plugins: [
                {
                  name: 'removeDimensions',
                },
              ],
            },
          },
        },
      ],
    })
    return config
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

export default withVanillaExtract(nextConfig)
