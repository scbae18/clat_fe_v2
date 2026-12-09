import type { Metadata } from 'next'
import { LandingView } from '@/components/landing/v2/LandingView'

export const metadata: Metadata = {
  title: '클랫 — 수업 기록부터 학부모 알림톡까지',
  description: '간단한 수업 결과만 입력하면 학생별 학부모 문자까지 한번에. 설치도, 미팅도 없이 가입한 날부터 바로 시작하세요.',
}

export default function LandingPage() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;900&display=swap"
      />
      <LandingView />
    </>
  )
}
