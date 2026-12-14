import { faqGroups, type FaqTable } from '@/components/landing/v2/faq'
import type { ScreenTourId } from '@/features/tutorial/tutorialSteps'

export const KAKAO_INQUIRY_URL = 'https://open.kakao.com/o/seokNvki'

export type HelpFaqItem = {
  id: string
  groupId: string
  groupLabel: string
  question: string
  answer: string
  table?: FaqTable
}

export const FAQ_GROUPS = faqGroups.map((group) => ({
  id: group.id,
  label: group.label,
}))

export const FAQ_ITEMS: readonly HelpFaqItem[] = faqGroups.flatMap((group) =>
  group.items.map((item, index) => ({
    id: `${group.id}-${index}`,
    groupId: group.id,
    groupLabel: group.label,
    question: item.q,
    answer: item.a,
    table: item.table,
  })),
)

export const MANUAL_STEPS = [
  {
    label: 'STEP 0',
    minutes: 2,
    title: '학생 반 등록하기',
    body: '반을 만들고 학생을 넣는 자리',
    focus: 0,
  },
  {
    label: 'STEP 1',
    minutes: 3,
    title: '수업 템플릿 만들기',
    body: '공통 칸과 점수·선택·완료 항목',
    focus: 1,
  },
  {
    label: 'STEP 2',
    minutes: 2,
    title: 'AI 조교 설정하기',
    body: '피드백 방식, 말투, 길이',
    focus: 2,
  },
  {
    label: 'STEP 3',
    minutes: 2,
    title: '인사말 설정하기',
    body: '문자 앞뒤 인사와 미리보기',
    focus: 3,
  },
  {
    label: 'STEP 4',
    minutes: 2,
    title: '출결 시작하기',
    body: '출결 링크가 선생님 번호로 가는 연습',
    focus: 4,
  },
  {
    label: 'STEP 5',
    minutes: 3,
    title: '수업 데이터 입력하기',
    body: '공통 내용과 학생별 칸',
    focus: 5,
  },
  {
    label: 'STEP 6',
    minutes: 2,
    title: '알림톡 보내기',
    body: '채워진 미리보기를 보고 발송',
    focus: 6,
  },
  {
    label: 'STEP 7',
    minutes: 2,
    title: '학생 대시보드 보기',
    body: '미완료 항목과 점수 추이',
    focus: 7,
  },
] as const

export const MANUAL_EXTRAS: readonly {
  screen: ScreenTourId
  href?: string
  title: string
  body: string
}[] = [
  {
    screen: 'alimtalk-settings',
    href: '/tools/greeting',
    title: '인사말',
    body: '문자 앞뒤 인사와 미리보기',
  },
  {
    screen: 'alimtalk-test',
    href: '/alimtalk/test',
    title: '알림톡 테스트',
    body: '수업, 출결, 공지 문자를 받아보기',
  },
  {
    screen: 'alimtalk-broadcast',
    href: '/alimtalk/broadcast',
    title: '공지 보내기',
    body: '받을 학생과 공지 내용',
  },
  {
    screen: 'alimtalk-history',
    href: '/alimtalk/history',
    title: '보낸 문자',
    body: '보낸 기록을 종류별로 보기',
  },
  {
    screen: 'student',
    title: '학생 대시보드',
    body: '출석, 미완료 항목, 점수 추이',
  },
]

export type HelpTab = 'all' | 'manual' | 'faq' | 'updates' | 'notices'

export const HELP_TABS: { id: HelpTab; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'manual', label: '사용 매뉴얼' },
  { id: 'faq', label: '자주 묻는 질문' },
  { id: 'updates', label: '업데이트' },
  { id: 'notices', label: '공지' },
]
