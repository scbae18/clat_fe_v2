'use client'

import { useSyncExternalStore } from 'react'
import { breakpoint } from '@/styles/tokens/breakpoints'

const QUERY = `(max-width: ${breakpoint.phoneMax}px)`

function subscribe(onChange: () => void) {
  const list = window.matchMedia(QUERY)
  list.addEventListener('change', onChange)
  return () => list.removeEventListener('change', onChange)
}

/** 모바일 너비인지. 서버 렌더링과 첫 하이드레이션 동안은 null. */
export function useIsPhone(): boolean | null {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => null,
  )
}
