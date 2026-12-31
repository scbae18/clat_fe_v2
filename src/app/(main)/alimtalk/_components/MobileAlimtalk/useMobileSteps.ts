'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useUiStore } from '@/stores/uiStore'

const KEY = 'clatMobileStep'

function readDepth(): number {
  const value: unknown = window.history.state?.[KEY]
  return typeof value === 'number' ? value : 0
}

/** 같은 주소 안의 하위 화면. 휴대폰 뒤로 가기로 한 단계씩 돌아간다. */
export function useMobileSteps() {
  const [depth, setDepth] = useState(0)
  const current = useRef(0)
  const pending = useRef(false)
  const rootScroll = useRef(0)

  const apply = useCallback((next: number) => {
    current.current = next
    setDepth(next)
  }, [])

  useEffect(() => {
    const basePath = window.location.pathname
    const onPop = () => {
      if (window.location.pathname !== basePath) return
      if (pending.current) {
        pending.current = false
        return
      }
      const next = readDepth()
      // 앞으로 가기로 지난 단계에 다시 들어가지 않는다.
      if (next > current.current) {
        pending.current = true
        window.history.go(current.current - next)
        return
      }
      apply(next)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [apply])

  const forward = useCallback(() => {
    if (pending.current) return
    if (current.current === 0) rootScroll.current = window.scrollY
    const next = current.current + 1
    window.history.pushState({ [KEY]: next }, '')
    apply(next)
  }, [apply])

  const backTo = useCallback(
    (target: number) => {
      const delta = current.current - target
      if (delta <= 0) return
      apply(target)
      pending.current = true
      window.history.go(-delta)
    },
    [apply],
  )

  return { depth, forward, backTo, rootScroll }
}

export function useHideMobileChrome(hide: boolean) {
  const setSubScreen = useUiStore((s) => s.setMobileSubScreen)
  useLayoutEffect(() => {
    setSubScreen(hide)
    return () => setSubScreen(false)
  }, [hide, setSubScreen])
}
