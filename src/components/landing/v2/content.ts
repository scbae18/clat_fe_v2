import { KAKAO_INQUIRY_URL } from '@/app/(main)/help/_lib/content'

export const KAKAO_URL = KAKAO_INQUIRY_URL
export const INSTAGRAM_URL = 'https://www.instagram.com/clat.official/'

export const whySlides = [
  {
    id: 'lesson',
    tab: '수업 입력',
    title: '수업 입력',
    body: '출결 · 점수 · 과제를 표 하나에 입력해요.\n공통 내용은 한 번만 쓰고, 진행도로 입력 현황을 바로 확인해요.',
    image: '/images/landing/card-lesson.png',
    alt: '수업 입력 화면. 공통 내용과 학생별 출결, 점수, 과제를 한 표에서 입력합니다.',
  },
  {
    id: 'talk',
    tab: '알림톡',
    title: '알림톡',
    body: '수업 기록이 학생별 학부모 알림톡으로 이어져요.\n보낸 문자와 실패한 번호를 확인하고 바로 다시 보낼 수 있어요.',
    image: '/images/landing/card-talk.png',
    alt: '알림톡 보낸 문자 화면. 실패 건수와 다시 보내기 버튼이 보입니다.',
  },
  {
    id: 'class',
    tab: '학생 · 반 관리',
    title: '학생 · 반 관리',
    body: '엑셀로 학생을 한 번에 등록하고, 반 태그로 일정까지 지정해요.\n학생별 과제 완료율도 한눈에 확인해요.',
    image: '/images/landing/card-class.png',
    alt: '학생 · 반 관리 화면. 엑셀 등록과 과제 완료율이 보입니다.',
  },
  {
    id: 'parent',
    tab: '학부모 리포트',
    title: '학부모 리포트',
    body: '학부모님은 휴대폰으로 학습 리포트를 받아요.\n이번 수업 기록부터 지난 수업 기록까지 링크 하나로 확인해요.',
    image: '/images/landing/card-parent.png',
    alt: '학부모 휴대폰 리포트. 오늘 수업 요약과 선생님 피드백이 보입니다.',
  },
  {
    id: 'tools',
    tab: '수업 도구',
    title: '수업 도구',
    body: 'AI 조교와 템플릿으로 수업 준비를 빠르게 해요.\n피드백 문구, 테스트, 수업 템플릿을 한 곳에서 관리해요.',
    image: '/images/landing/card-tools.png',
    alt: '수업 도구의 AI 조교 설정 화면. 피드백 방식과 톤을 고릅니다.',
  },
] as const

export const quotes = [
  {
    lines: ['수업 끝나고', '출결 점수 과제를', '엑셀이랑 메모장에', '따로따로 정리'],
    tag: '엑셀 따로, 메모장 따로',
  },
  {
    lines: ['학부모 문자,', '학생 수만큼', '하나하나 직접 작성'],
    tag: '학생 수만큼 문자 새로 쓰기',
  },
  {
    lines: ['‘이 학생 과제 냈던가?’', '명단 처음부터', '다시 훑기'],
    tag: '과제 확인은 처음부터 다시',
  },
  {
    lines: ['출결,', '학생 하나하나', '호명하면서 체크'],
    tag: '출결은 한 명씩 호명',
  },
] as const

export const benefits = [
  {
    icon: '/images/landing/icon-start.png',
    title: '가입후\n바로시작',
    body: '설치도, 미팅도 필요 없어요.\n오늘 당장 쓸 수 있어요.',
    size: 116,
  },
  {
    icon: '/images/landing/icon-track.png',
    title: '수업기록\n추적 자동화',
    body: '미완료 학생을 자동으로 추려줘서\n놓치는 일이 없어요.',
    size: 128,
  },
  {
    icon: '/images/landing/icon-talk.png',
    title: '간편한\n알림톡 발송',
    body: '수업 데이터를 입력하면\n버튼 하나로 알림톡이 발송돼요.',
    size: 116,
  },
] as const

export const plans = [
  { name: '무료', monthly: 0, students: '학생 10명', messages: '알림톡 월 30통', cta: '무료로 시작하기' },
  { name: '베이직', monthly: 19900, students: '학생 30명', messages: '알림톡 월 500통', cta: '베이직으로 시작하기' },
  { name: '스탠다드', monthly: 29900, students: '학생 80명', messages: '알림톡 월 1,300통', cta: '스탠다드으로 시작하기', featured: true },
  { name: '플러스', monthly: 39900, students: '학생 120명', messages: '알림톡 월 2,000통', cta: '플러스로 시작하기' },
  { name: '프로', monthly: 49900, students: '학생 제한 없음', messages: '알림톡 월 2,500통', cta: '프로로 시작하기' },
] as const

export const reviewsRowA = [
  {
    quote:
      '업무 속도가 말도 안 되게 빨라져서 너무 좋았습니다. 다른 비슷한 프로그램들은 자질구레하게 다른 기능들이 많아서 등록을 망설였는데, 저한테 필요한 기능들만 모아져 있는 느낌이에요.',
    initial: '김',
    name: '김OO 선생님',
    role: '중등 수학 강사',
    avatar: 'ink' as const,
    nameColor: 'ink' as const,
  },
  {
    quote: '수업 후 학부모들에게 하나하나 카톡으로 피드백을 전달하였는데, 클랫을 통해서 업무 시간이 조금 단축되었습니다.',
    initial: '이',
    name: '이OO 선생님',
    role: '고등 영어 강사',
    avatar: 'blue' as const,
    nameColor: 'ink' as const,
  },
  {
    quote:
      '개별 피드백으로 나가는 항목이 포맷으로 만든 대로 고정되는 게 아니라 항목별로 지워지기도 하고 그날그날 만들 수도 있는 기능이 편했음. 유연하게 사용할 수 있어서 좋았음.',
    initial: '박',
    name: '박OO 선생님',
    role: '초등 국어 강사',
    avatar: 'blue' as const,
    nameColor: 'ink' as const,
  },
  {
    quote: '간결한 인터페이스로 내가 원하는 내용을 수정하여 간단하게 전송할 수 있다는 점에서 만족스러웠습니다.',
    initial: '최',
    name: '최OO 선생님',
    role: '중등 과학 강사',
    avatar: 'ink' as const,
    nameColor: 'blue' as const,
  },
  {
    quote: '수기로 관리해 여러 곳에 있던 내용을 한 번에 모아서 정돈된 상태로 볼 수 있어 좋았다.',
    initial: '정',
    name: '정OO 선생님',
    role: '고등 수학 강사',
    avatar: 'blue' as const,
    nameColor: 'ink' as const,
  },
  {
    quote:
      '반을 입력해 놓으면 힘을 들이지 않고 공지 전달이 가능한 점 너무 좋습니다. 부모님들도 학생의 테스트 통과 유무, 그날의 진도 등을 확인할 수 있어서 신뢰도에 더 도움이 될 것 같습니다.',
    initial: '한',
    name: '한OO 선생님',
    role: '중등 영어 강사',
    avatar: 'ink' as const,
    nameColor: 'ink' as const,
  },
]

export const reviewsRowB = [
  {
    quote: '너무 좋아요. 편하고 학부모 연락이 부담스러웠는데 클랫 사용으로 편리해지고 더 이상 애들한테 과제 질문을 받지 않아도 되어서 좋아요.',
    initial: '윤',
    name: '윤OO 선생님',
    role: '초등 수학 강사',
    avatar: 'ink' as const,
    nameColor: 'ink' as const,
  },
  {
    quote: '실제 현장에 있는 강사의 의견을 반영하여 만들어주시는 게 잘 느껴지는 프로그램이었고 앞으로도 의견 반영 많이 해주시면 좋겠습니다.',
    initial: '장',
    name: '장OO 선생님',
    role: '고등 국어 강사',
    avatar: 'blue' as const,
    nameColor: 'ink' as const,
  },
  {
    quote: '학생들을 더 꼼꼼히 신경 쓸 수 있게 된 점이 좋습니다.',
    initial: '오',
    name: '오OO 선생님',
    role: '중등 사회 강사',
    avatar: 'blue' as const,
    nameColor: 'blue' as const,
  },
  {
    quote: '전에 쓰던 프로그램에 비해 압도적으로 편합니다!',
    initial: '서',
    name: '서OO 선생님',
    role: '고등 과학 강사',
    avatar: 'ink' as const,
    nameColor: 'ink' as const,
  },
  {
    quote:
      '전반적으로 다른 학원에서 개별적으로 개발한 부분을 개인이 사용할 수 있어서 좋았어요. 한눈에 학부모님들께서 직접 보기 편하게 해주셔서 좋았어요.',
    initial: '배',
    name: '배OO 선생님',
    role: '초등 영어 강사',
    avatar: 'blue' as const,
    nameColor: 'ink' as const,
  },
  {
    quote: '한 번 시작한 안내를 그만두기 어려웠는데 알림톡으로 전송해주니 학생들도 잘 읽고 편하게 받아들여서 오히려 업무 시간이 많이 줄었습니다.',
    initial: '노',
    name: '노OO 선생님',
    role: '중등 수학 강사',
    avatar: 'ink' as const,
    nameColor: 'ink' as const,
  },
]

export const faqs = [
  {
    q: '프로그램을 설치하거나 교육을 받아야 하나요?',
    a: '아니요. 웹에서 가입하자마자 바로 쓸 수 있어요.',
  },
  {
    q: '학부모님도 앱을 설치해야 하나요?',
    a: '아니요. 앱을 설치하지 않아도 알림톡 속 링크로 수업 결과와 출결을 확인해요.',
  },
  {
    q: '여러 학원에서 수업해도 쓸 수 있나요?',
    a: '네. 선생님 개인 계정으로 여러 학원의 반을 나눠 관리할 수 있어요.',
  },
  {
    q: '테스터는 어떻게 신청하나요?',
    a: '카카오톡 채널로 테스터 신청을 남겨 주세요. 클랫 팀이 확인한 뒤 안내드려요.',
  },
] as const

export function yearlyTotal(monthly: number) {
  return monthly * 10
}

export function yearlyPerMonth(monthly: number) {
  return Math.round((monthly * 10) / 12)
}
