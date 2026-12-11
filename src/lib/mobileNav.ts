export const PHONE_NAV_TABS = [
  { id: 'home', href: '/home', label: '홈' },
  { id: 'lesson', href: '/lesson', label: '수업' },
  { id: 'management', href: '/management', label: '학생' },
] as const

export type PhoneNavTabId = (typeof PHONE_NAV_TABS)[number]['id'] | 'more'

export const MORE_LINKS = [
  { href: '/template', label: '수업 도구' },
  { href: '/alimtalk/broadcast', label: '알림톡' },
  { href: '/help', label: '도움말 · 소식' },
  { href: '/me', label: '내 정보' },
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

export function isMoreRoute(pathname: string): boolean {
  return (
    isLessonToolsPath(pathname) ||
    pathname.startsWith('/alimtalk') ||
    pathname.startsWith('/help') ||
    pathname.startsWith('/me')
  )
}

export function getActivePhoneTab(pathname: string): PhoneNavTabId {
  if (pathname.startsWith('/lesson')) return 'lesson'
  if (pathname.startsWith('/management') || pathname.startsWith('/students')) {
    return 'management'
  }
  if (isMoreRoute(pathname)) return 'more'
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
