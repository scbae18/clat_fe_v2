import type { MetadataRoute } from 'next'
import { SITE_ORIGIN } from '@/lib/site'

const privatePaths = [
  '/login',
  '/signup',
  '/find-password',
  '/auth',
  '/admin',
  '/home',
  '/lesson',
  '/management',
  '/students',
  '/template',
  '/alimtalk',
  '/ai',
  '/billing',
  '/me',
  '/help',
  '/tools',
  '/check',
  '/parent',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/llms.txt'],
      disallow: privatePaths,
    },
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
    host: SITE_ORIGIN,
  }
}
