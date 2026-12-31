export const PHONE_NAV_TABS = [
  { id: 'home', href: '/home', label: '홈', icon: 'tab-home' },
  { id: 'lesson', href: '/lesson', label: '수업 입력', icon: 'tab-lesson' },
  { id: 'management', href: '/management', label: '학생·반 관리', icon: 'tab-students' },
  { id: 'alimtalk', href: '/alimtalk/broadcast', label: '알림톡', icon: 'tab-alimtalk' },
  { id: 'tools', href: '/template', label: '수업 도구', icon: 'tab-tools' },
] as const

export type PhoneNavTabId = (typeof PHONE_NAV_TABS)[number]['id']

export const PROFILE_LINKS = [
  { href: '/me', label: '내 정보 보기', icon: 'menu-me' },
  { href: '/help', label: '도움말 · 소식', icon: 'menu-help' },
] as const

export function isAlimtalkTestPath(pathname: string): boolean {
  return pathname.startsWith('/alimtalk/test')
}

export function isLessonToolsPath(pathname: string): boolean {
  return (
    pathname.startsWith('/template') ||
    pathname.startsWith('/ai') ||
    pathname.startsWith('/tools') ||
    isAlimtalkTestPath(pathname)
  )
}

export function isAlimtalkNavPath(pathname: string): boolean {
  return pathname.startsWith('/alimtalk') && !isAlimtalkTestPath(pathname)
}

export function isLessonDetailPath(pathname: string): boolean {
  return /^\/lesson\/\d+$/.test(pathname)
}

export function isClassDetailPath(pathname: string): boolean {
  return /^\/management\/[^/]+$/.test(pathname)
}

export function isManagementNavPath(pathname: string): boolean {
  return pathname === '/management' || isClassDetailPath(pathname) || /^\/students\/[^/]+$/.test(pathname)
}

/** 프로필 메뉴에서 여는 화면. 하단 탭 없이 뒤로 가기만 둔다. */
export function isProfileScreenPath(pathname: string): boolean {
  return pathname === '/me' || pathname === '/help' || pathname.startsWith('/help/')
}

export function isHomePath(pathname: string): boolean {
  return pathname === '/home'
}

/** 내 정보·도움말처럼 프로필 메뉴에서 여는 화면은 선택된 탭이 없다. */
export function getActivePhoneTab(pathname: string): PhoneNavTabId | null {
  if (pathname.startsWith('/lesson')) return 'lesson'
  if (pathname.startsWith('/management') || pathname.startsWith('/students')) {
    return 'management'
  }
  if (isLessonToolsPath(pathname)) return 'tools'
  if (isAlimtalkNavPath(pathname)) return 'alimtalk'
  if (pathname.startsWith('/help') || pathname.startsWith('/me')) return null
  return 'home'
}

export function getMobileTitle(pathname: string): string {
  if (pathname.startsWith('/lesson/new')) return '수업 만들기'
  if (isLessonDetailPath(pathname)) return '수업 상세'
  if (pathname.startsWith('/lesson')) return '수업 입력'
  if (pathname.startsWith('/management/') && pathname !== '/management') return '반 상세'
  if (pathname.startsWith('/management')) return '학생·반 관리'
  if (pathname.startsWith('/students')) return '학생 대시보드'
  if (pathname.startsWith('/template/new')) return '수업 템플릿 생성'
  if (/^\/template\/\d+\/edit/.test(pathname)) return '수업 템플릿 수정'
  if (isLessonToolsPath(pathname)) return '수업 도구'
  if (pathname.startsWith('/alimtalk')) return '알림톡'
  if (pathname.startsWith('/help')) return '도움말 · 소식'
  if (pathname.startsWith('/me')) return '내 정보'
  return '홈'
}
