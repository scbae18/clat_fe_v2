import { plans } from '@/components/landing/v2/content'
import { faqAnswerText, faqGroups } from '@/components/landing/v2/faq'
import { SITE_DEFINITION, SITE_ORIGIN } from '@/lib/site'

export function GET() {
  const lines = [
    '# 클랫 (clat)',
    '',
    SITE_DEFINITION,
    '',
    `사이트: ${SITE_ORIGIN}`,
    '인스타그램: https://www.instagram.com/clat.official/',
    '',
    '## 공개 페이지',
    `- ${SITE_ORIGIN}`,
    `- ${SITE_ORIGIN}/terms`,
    `- ${SITE_ORIGIN}/privacy`,
    `- ${SITE_ORIGIN}/refund`,
    '',
    '## 요금',
    '표시 가격은 부가세 포함. 연 요금은 월 요금의 10배. 가입하면 무료 요금제로 시작한다.',
    ...plans.map((plan) => `- ${plan.name}: ${plan.students}, ${plan.messages}, 월 ${plan.monthly.toLocaleString('ko-KR')}원`),
    '',
    '## 자주 묻는 질문',
  ]

  for (const group of faqGroups) {
    lines.push('', `### ${group.label}`)
    for (const item of group.items) {
      lines.push('', `Q. ${item.q}`, `A. ${faqAnswerText(item)}`)
    }
  }

  return new Response(`${lines.join('\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
