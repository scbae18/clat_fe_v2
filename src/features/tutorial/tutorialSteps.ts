import type { TutorialState } from './tutorialApi'
import type { TutorialAction } from './tutorialEvents'

/** 마지막 단계 번호. 0부터 센다. */
export const TOTAL_STEPS = 7

export const STEP_TITLES: Record<number, string> = {
  0: '학생 반 등록하기',
  1: '수업 템플릿 만들기',
  2: 'AI 조교 설정하기',
  3: '인사말 설정하기',
  4: '출결 시작하기',
  5: '수업 데이터 입력하기',
  6: '알림톡 보내기',
  7: '학생 대시보드 보기',
}

/** 혼자 열어도 첫 안내부터 본다. */
export const SOLO_OPEN_BEAT: Partial<Record<number, number>> = {}

export type TourPlace = 'management' | 'template' | 'ai' | 'greeting' | 'lesson' | 'student'

export interface TutorialBeat {
  anchor: string
  title: string
  body: string
  note?: string
  mode: 'next' | 'click' | 'action'
  action?: TutorialAction
  /** 서버 단계를 올리지 않고 이 화면 안에서만 넘어간다. */
  local?: boolean
  /** 다음을 누르면 서버 단계를 넘긴다. */
  advance?: TutorialAction
  finish?: boolean
  allowSkip?: boolean
  /** 이 값이 열리기 전에는 다음을 누를 수 없다. */
  gate?: string
  place?: TourPlace
  /** 화면 안내가 이 주소로 옮겨 섹션을 보여 준다. */
  href?: string
}

export type ScreenTourId =
  | 'student'
  | 'alimtalk-settings'
  | 'alimtalk-broadcast'
  | 'alimtalk-history'
  | 'alimtalk-test'

export function placeHref(place: TourPlace, state: TutorialState): string | null {
  switch (place) {
    case 'management':
      return '/management?tab=class'
    case 'template':
      return state.template_id ? `/template/${state.template_id}/edit` : null
    case 'ai':
      return '/ai'
    case 'greeting':
      return '/tools/greeting'
    case 'lesson':
      return state.lesson_id ? `/lesson/${state.lesson_id}` : null
    case 'student':
      return state.student_id ? `/students/${state.student_id}` : null
    default:
      return null
  }
}

export function beatHref(beat: TutorialBeat, state: TutorialState): string | null {
  if (beat.href) return beat.href
  if (beat.place) return placeHref(beat.place, state)
  return null
}

export function isOnPlace(pathname: string, search: string, href: string | null): boolean {
  if (!href) return false
  const url = new URL(href, 'http://local')
  if (url.pathname !== pathname) return false
  const current = new URLSearchParams(search)
  for (const [key, value] of url.searchParams) {
    if (current.get(key) !== value) return false
  }
  return true
}

export function screenForPath(pathname: string): ScreenTourId | null {
  if (/^\/students\/\d+/.test(pathname)) return 'student'
  if (pathname.startsWith('/tools/greeting')) return 'alimtalk-settings'
  if (pathname.startsWith('/alimtalk/broadcast')) return 'alimtalk-broadcast'
  if (pathname.startsWith('/alimtalk/history')) return 'alimtalk-history'
  if (pathname.startsWith('/alimtalk/test')) return 'alimtalk-test'
  return null
}

const at = (place: TourPlace, beat: Omit<TutorialBeat, 'place'>): TutorialBeat => ({ ...beat, place })
const management = (beat: Omit<TutorialBeat, 'place'>) => at('management', beat)
const template = (beat: Omit<TutorialBeat, 'place'>) => at('template', beat)
const ai = (beat: Omit<TutorialBeat, 'place'>) => at('ai', beat)
const greeting = (beat: Omit<TutorialBeat, 'place'>) => at('greeting', beat)
const lesson = (beat: Omit<TutorialBeat, 'place'>) => at('lesson', beat)
const student = (beat: Omit<TutorialBeat, 'place'>) => at('student', beat)

const CLASS_TAB = '/management?tab=class'
const STUDENT_TAB = '/management?tab=students'

export const TUTORIAL_BEATS: Record<number, TutorialBeat[]> = {
  0: [
    management({
      anchor: 'class-tab',
      href: CLASS_TAB,
      title: '반',
      body: '수업을 하기위한 반을 만드는 곳입니다.',
      mode: 'next',
    }),
    management({
      anchor: 'class-add',
      href: CLASS_TAB,
      title: '반 추가',
      body: '학원 이름, 반 이름, 수업 요일을 적어 반을 만듭니다.',
      mode: 'next',
    }),
    management({
      anchor: 'tutorial-class',
      href: CLASS_TAB,
      title: '연습 반',
      body: '이 튜토리얼은 클랫반으로만 진행합니다. 튜토리얼이 끝나면 연습 반은 지워집니다.',
      mode: 'next',
    }),
    management({
      anchor: 'students-tab',
      href: CLASS_TAB,
      title: '학생',
      body: '학생 탭을 눌러 주세요.',
      mode: 'click',
    }),
    management({
      anchor: 'students-register',
      href: STUDENT_TAB,
      title: '학생 추가',
      body: '이름과 학생·학부모 번호를 적어 한 명씩 등록합니다.',
      mode: 'next',
    }),
    management({
      anchor: 'tutorial-student',
      href: STUDENT_TAB,
      title: '연습 학생',
      body: '연습 학생 한 명이 클랫반에 이미 들어 있습니다. 튜토리얼이 끝나면 함께 지워집니다.',
      mode: 'next',
      advance: 'tour-next',
    }),
  ],
  1: [
    template({
      anchor: 'template-intro',
      title: '수업 템플릿',
      body: '수업마다 적을 칸을 미리 만들어 두는 곳입니다. 예시 항목이 이미 들어 있습니다.',
      mode: 'next',
    }),
    template({
      anchor: 'template-common',
      title: '공통 내용',
      body: '반 학생 모두에게 똑같이 전달하는 칸입니다. 예: 오늘 수업 내용.',
      mode: 'next',
    }),
    template({
      anchor: 'template-individual',
      title: '개별 내용',
      body: '학생마다 다르게 적는 칸입니다. 항목을 추가할 때 유형을 고릅니다.',
      mode: 'next',
    }),
    template({
      anchor: 'template-individual-add',
      title: '항목 추가',
      body: '항목 추가를 눌러 주세요.',
      mode: 'click',
    }),
    template({
      anchor: 'template-type-number',
      title: '점수형',
      body: '시험 점수처럼 숫자를 적는 칸입니다. 발송할 때 평균과 최고점을 보여 줍니다.',
      mode: 'next',
    }),
    template({
      anchor: 'template-type-text',
      title: '텍스트형',
      body: '메모처럼 글을 적는 칸입니다.',
      mode: 'next',
    }),
    template({
      anchor: 'template-type-choice',
      title: '선택형',
      body: '보기를 만들어 두고 그 중 하나를 고르는 칸입니다.',
      mode: 'next',
    }),
    template({
      anchor: 'template-type-completion',
      title: '완료형',
      body: '했는지 안 했는지만 표시하는 칸입니다. 안 한 항목은 따로 모입니다.',
      mode: 'next',
    }),
    template({
      anchor: 'template-preview',
      title: '문자 미리보기',
      body: '오른쪽이 학부모에게 갈 문자입니다. 학원 이름은 예시입니다.',
      mode: 'next',
      advance: 'tour-next',
    }),
  ],
  2: [
    ai({
      anchor: 'ai-mode-AUTO',
      title: '자동',
      body: '수업 기록을 보고 AI가 피드백을 작성합니다.',
      mode: 'next',
    }),
    ai({
      anchor: 'ai-mode-ASSIST',
      title: '다듬기',
      body: '적은 메모만 말투에 맞게 다듬습니다. 없는 내용은 넣지 않습니다.',
      mode: 'next',
    }),
    ai({
      anchor: 'ai-mode-MANUAL',
      title: '직접 쓰기',
      body: '피드백 문장을 선생님이 직접 작성합니다.',
      mode: 'next',
    }),
    ai({
      anchor: 'ai-tone',
      title: '피드백 말투',
      body: '학부모에게 가는 글의 말투를 고릅니다.',
      mode: 'next',
    }),
    ai({
      anchor: 'ai-period',
      title: '데이터 기간',
      body: '피드백에 참고할 수업 기간입니다.',
      mode: 'next',
    }),
    ai({
      anchor: 'ai-length',
      title: '피드백 길이',
      body: '글의 길이를 정합니다. 직접 쓰기에서는 잠겨 있습니다.',
      mode: 'next',
    }),
    ai({
      anchor: 'ai-include',
      title: '필수 포함 내용',
      body: '피드백에 꼭 넣을 내용을 여러 개 고를 수 있습니다.',
      mode: 'next',
      advance: 'tour-next',
    }),
  ],
  3: [
    greeting({
      anchor: 'alimtalk-intro',
      title: '인트로',
      body: '수업, 출결, 공지 문자 맨 앞에 붙는 인사입니다.',
      mode: 'next',
    }),
    greeting({
      anchor: 'alimtalk-variables',
      title: '자동 정보',
      body: '학생 이름처럼 보낼 때 실제 정보로 바뀌는 칸입니다.',
      mode: 'next',
    }),
    greeting({
      anchor: 'alimtalk-outro',
      title: '아웃트로',
      body: '문자 맨 끝에 붙는 안내입니다.',
      mode: 'next',
    }),
    greeting({
      anchor: 'alimtalk-preview',
      title: '미리보기',
      body: '오른쪽에서 문자가 어떻게 보이는지 확인합니다.',
      mode: 'next',
      advance: 'tour-next',
    }),
  ],
  4: [
    lesson({
      anchor: 'attendance-open',
      title: '출결 창 열기',
      body: '출결 시작하기를 눌러 주세요. 오늘 연습 수업으로 바로 들어옵니다.',
      mode: 'click',
    }),
    lesson({
      anchor: 'attendance-start',
      title: '출결 문자 발송',
      body: '시간을 고르고 출결 시작을 눌러 주세요. 연습 문자는 선생님 번호로 갑니다.',
      mode: 'action',
      action: 'attendance-opened',
      local: true,
    }),
    lesson({
      anchor: 'attendance-detail',
      title: '출결 현황',
      body: '출석 코드와 출석·결석 인원을 볼 수 있습니다.',
      mode: 'next',
      local: true,
    }),
    lesson({
      anchor: 'attendance-detail-students',
      title: '학생별 출결',
      body: '학생마다 출석 상태를 바로 고칠 수 있습니다.',
      mode: 'next',
      local: true,
    }),
    lesson({
      anchor: 'attendance-detail-end',
      title: '출결 종료',
      body: '출결 종료하기를 눌러 주세요.',
      mode: 'click',
      local: true,
    }),
    lesson({
      anchor: 'attendance-end-confirm',
      title: '종료 확인',
      body: '창에서 종료를 한 번 더 눌러 주세요.',
      mode: 'action',
      action: 'attendance-ended',
      local: true,
      allowSkip: true,
    }),
    lesson({
      anchor: 'attendance-ended-lesson',
      title: '출결이 끝났어요',
      body: '수업 입력하기를 눌러 주세요.',
      mode: 'click',
      advance: 'attendance-ended',
    }),
  ],
  5: [
    lesson({
      anchor: 'lesson-common',
      title: '공통 내용',
      body: '모두에게 보낼 내용을 적는 칸입니다.',
      mode: 'next',
    }),
    lesson({
      anchor: 'lesson-col-attendance',
      title: '출결',
      body: '연습 학생이 출석했는지 고릅니다.',
      mode: 'next',
    }),
    lesson({
      anchor: 'lesson-col-score',
      title: '점수형',
      body: '숫자 점수를 적습니다. 만점을 같이 둘 수 있습니다.',
      mode: 'next',
    }),
    lesson({
      anchor: 'lesson-col-select',
      title: '선택형',
      body: '만들어 둔 보기 중 하나를 고릅니다.',
      mode: 'next',
    }),
    lesson({
      anchor: 'lesson-col-complete',
      title: '완료형',
      body: '과제를 했는지 표시합니다. 안 한 항목은 나중에 따로 모입니다.',
      mode: 'next',
    }),
    lesson({
      anchor: 'lesson-col-text',
      title: '텍스트형',
      body: '학생마다 다른 메모를 적습니다.',
      mode: 'next',
    }),
    lesson({
      anchor: 'lesson-table',
      title: '칸 채우기',
      body: '연습 학생의 칸을 채워 주세요. 칸이 채워지면 다음으로 넘어갑니다.',
      mode: 'action',
      action: 'lesson-input',
    }),
  ],
  6: [
    lesson({
      anchor: 'alimtalk-open',
      title: '알림톡 발송',
      body: '알림톡 전송하기를 눌러 주세요.',
      mode: 'click',
    }),
    lesson({
      anchor: 'alimtalk-message-tab',
      title: '문자 미리보기',
      body: '학부모에게 갈 문자입니다. 수업에서 적은 내용이 채워져 있습니다.',
      mode: 'next',
    }),
    lesson({
      anchor: 'alimtalk-dashboard-tab',
      title: '대시보드 미리보기',
      body: '대시보드 탭을 눌러 주세요.',
      mode: 'click',
    }),
    lesson({
      anchor: 'alimtalk-feedback',
      title: '피드백',
      body: 'AI가 학생별 피드백을 적는 자리입니다.',
      mode: 'next',
    }),
    lesson({
      anchor: 'alimtalk-incomplete',
      title: '미완료 항목',
      body: '완료형 칸 중 아직 하지 않은 항목만 모아서 보여 줍니다.',
      mode: 'next',
    }),
    lesson({
      anchor: 'alimtalk-recent',
      title: '최근 수업',
      body: '지난 연습 수업의 출결과 점수를 한눈에 볼 수 있습니다.',
      mode: 'next',
    }),
    lesson({
      anchor: 'alimtalk-send-open',
      title: '발송 준비',
      body: '보내기 버튼을 눌러 주세요.',
      mode: 'click',
      allowSkip: true,
    }),
    lesson({
      anchor: 'alimtalk-send',
      title: '휴대폰 확인',
      body: '발송을 누르면 선생님 휴대폰으로 문자가 갑니다.',
      mode: 'action',
      action: 'alimtalk-send',
      allowSkip: true,
    }),
  ],
  7: [
    student({
      anchor: 'student-heading',
      title: '학생 대시보드',
      body: '이 학생의 수업 기록을 선생님이 보는 화면입니다.',
      mode: 'next',
    }),
    student({
      anchor: 'student-profile',
      title: '학생 정보',
      body: '소속 반과 연락처를 볼 수 있습니다.',
      mode: 'next',
    }),
    student({
      anchor: 'student-stats',
      title: '이번 달 요약',
      body: '출석, 완료, 최근 점수를 한 줄로 봅니다.',
      mode: 'next',
    }),
    student({
      anchor: 'student-incomplete',
      title: '미완료 항목',
      body: '아직 하지 않은 완료형 항목만 보여 줍니다. 항목을 누르면 완료 처리할 수 있습니다.',
      mode: 'next',
    }),
    student({
      anchor: 'student-scores',
      title: '점수 추이',
      body: '수업 점수를 기간별 그래프로 볼 수 있습니다.',
      mode: 'next',
    }),
    student({
      anchor: 'student-ai',
      title: 'AI 분석',
      body: '이 학생의 기록을 바탕으로 분석을 볼 수 있습니다. 튜토리얼은 여기까지입니다.',
      mode: 'next',
      finish: true,
    }),
  ],
}

export const SCREEN_TOURS: Record<ScreenTourId, TutorialBeat[]> = {
  student: [
    {
      anchor: 'student-heading',
      title: '학생 화면',
      body: '이 학생의 수업 기록을 볼 수 있습니다.',
      mode: 'next',
    },
    {
      anchor: 'student-profile',
      title: '학생 정보',
      body: '소속 반과 연락처를 볼 수 있습니다.',
      mode: 'next',
    },
    {
      anchor: 'student-stats',
      title: '이번 달 요약',
      body: '출석, 완료, 최근 점수를 한 줄로 봅니다.',
      mode: 'next',
    },
    {
      anchor: 'student-incomplete',
      title: '미완료 항목',
      body: '아직 하지 않은 완료형 항목만 보여 줍니다. 항목을 누르면 완료 처리할 수 있습니다.',
      mode: 'next',
    },
    {
      anchor: 'student-scores',
      title: '점수 추이',
      body: '수업 점수를 기간별 그래프로 볼 수 있습니다.',
      mode: 'next',
    },
  ],
  'alimtalk-settings': [
    {
      anchor: 'alimtalk-intro',
      title: '문자 앞부분',
      body: '수업 문자 맨 앞에 붙는 인사입니다.',
      mode: 'next',
    },
    {
      anchor: 'alimtalk-variables',
      title: '자동 정보',
      body: '보낼 때 실제 정보로 바뀌는 칸입니다.',
      mode: 'next',
    },
    {
      anchor: 'alimtalk-outro',
      title: '문자 뒷부분',
      body: '수업 문자 끝에 붙는 안내입니다.',
      mode: 'next',
    },
    {
      anchor: 'alimtalk-preview',
      title: '미리보기',
      body: '오른쪽에서 문자를 확인합니다.',
      mode: 'next',
    },
  ],
  'alimtalk-broadcast': [
    {
      anchor: 'alimtalk-broadcast-recipients',
      title: '받을 학생',
      body: '전체 공지는 받을 학생을 먼저 골라 주세요.',
      mode: 'next',
    },
    {
      anchor: 'alimtalk-broadcast-compose',
      title: '공지 내용',
      body: '공지 종류를 고르고 안내사항을 적어 주세요.',
      mode: 'next',
    },
    {
      anchor: 'alimtalk-broadcast-preview',
      title: '공지 미리보기',
      body: '오른쪽에서 공지 문자를 확인합니다.',
      mode: 'next',
    },
  ],
  'alimtalk-history': [
    {
      anchor: 'alimtalk-history-filters',
      title: '기록 필터',
      body: '보낸 문자를 종류별로 골라 볼 수 있습니다.',
      mode: 'next',
    },
    {
      anchor: 'alimtalk-history-list',
      title: '발송 내역',
      body: '지금까지 보낸 기록을 볼 수 있습니다.',
      mode: 'next',
    },
  ],
  'alimtalk-test': [
    {
      anchor: 'alimtalk-test-phone',
      title: '알림톡 테스트',
      body: '테스트 문자는 선생님 번호로 갑니다.',
      mode: 'next',
    },
    {
      anchor: 'alimtalk-test-kinds',
      title: '문자 종류',
      body: '수업, 출결, 공지 문자 중 골라서 받아볼 수 있습니다.',
      mode: 'next',
    },
  ],
}
