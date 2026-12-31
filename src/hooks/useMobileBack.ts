'use client'

import { useRouter } from 'next/navigation'
import { isProfileScreenPath } from '@/lib/mobileNav'

let lastPath: string | null = null
let cameFromApp = false

/** 앱 안의 다른 화면에서 내 정보·도움말로 들어왔는지 기억한다. */
export function trackMobilePath(pathname: string) {
  if (!pathname || pathname === lastPath) return
  if (!isProfileScreenPath(pathname)) cameFromApp = false
  else if (lastPath && !isProfileScreenPath(lastPath)) cameFromApp = true
  lastPath = pathname
}

/** 이전 화면으로 돌아간다. 주소로 바로 들어왔으면 홈으로 간다. */
export function useMobileBack() {
  const router = useRouter()
  return () => {
    if (cameFromApp && window.history.length > 1) router.back()
    else router.replace('/home')
  }
}
