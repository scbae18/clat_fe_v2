import { LandingJsonLd } from '@/components/landing/v2/LandingJsonLd'
import { LandingView } from '@/components/landing/v2/LandingView'
import { publicPageMetadata } from '@/lib/site'

export const metadata = publicPageMetadata('/', '클랫 — 학원 강사·원장용 수업 기록·학부모 알림톡')

export default function LandingPage() {
  return (
    <>
      <LandingJsonLd />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;900&display=swap"
      />
      <LandingView />
    </>
  )
}
