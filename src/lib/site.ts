import type { Metadata } from 'next'

export const SITE_ORIGIN = 'https://clat.co.kr'
export const SITE_NAME = '클랫'
export const SITE_DEFINITION = '클랫은 학원 강사·원장용 수업 기록·학부모 알림톡 웹 서비스다.'

export const noIndexRobots: Metadata = {
  robots: { index: false, follow: false },
}

type PublicPath = '/' | '/terms' | '/privacy' | '/refund'

export function publicPageMetadata(path: PublicPath, title: string, description = SITE_DEFINITION): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'ko_KR',
      siteName: SITE_NAME,
      url: path,
      title,
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}
