export const KAKAO_INQUIRY_URL = 'https://open.kakao.com/o/seokNvki'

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

export const FAQ_ITEMS = [
  {
    id: 'alimtalk-missing',
    question: '알림톡이 학부모에게 안 갔어요',
    answer:
      '학부모 연락처가 바르게 등록됐는지 먼저 확인해 주세요. 알림톡 내역에서 실패 사유를 볼 수 있고, 실패한 학생에게만 다시 보낼 수 있어요.',
  },
  {
    id: 'excel',
    question: '학생을 엑셀로 한 번에 등록할 수 있나요?',
    answer:
      '학생·반 관리에서 엑셀 파일을 올리면 학생을 한 번에 넣을 수 있어요. 이름과 번호 열이 양식과 같아야 합니다.',
  },
  {
    id: 'template-history',
    question: '템플릿을 바꾸면 이전 수업 기록도 바뀌나요?',
    answer: '이미 입력한 수업은 그때의 칸을 유지합니다. 템플릿을 고쳐도 지난 기록의 내용이 다시 쓰이지 않아요.',
  },
  {
    id: 'parent-app',
    question: '학부모는 앱을 설치해야 하나요?',
    answer: '설치하지 않아도 됩니다. 알림톡 안의 링크로 수업 결과와 출결을 볼 수 있어요.',
  },
  {
    id: 'free-end',
    question: '무료 기간이 끝나면 어떻게 되나요?',
    answer: '내 정보의 요금제에서 남은 기간과 다음 결제를 확인할 수 있어요.',
  },
] as const

export type HelpTab = 'all' | 'manual' | 'faq' | 'updates' | 'notices'

export const HELP_TABS: { id: HelpTab; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'manual', label: '사용 매뉴얼' },
  { id: 'faq', label: '자주 묻는 질문' },
  { id: 'updates', label: '업데이트' },
  { id: 'notices', label: '공지' },
]
