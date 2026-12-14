'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

type Remembered = { x: number; w: number }

const remembered = new Map<string, Remembered>()

function write(root: HTMLElement, pos: Remembered) {
  root.style.setProperty('--tab-x', `${pos.x}px`)
  root.style.setProperty('--tab-w', `${pos.w}px`)
}

export function useTabIndicator(activeKey: string, id?: string) {
  const barRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const pending = useRef<Remembered | null>(null)

  const measure = useCallback(() => {
    const root = barRef.current
    if (!root) return null
    const active = root.querySelector<HTMLElement>('[data-tab-active="true"]')
    if (!active) return null
    return { root, active, x: active.offsetLeft, w: active.offsetWidth }
  }, [])

  useLayoutEffect(() => {
    const found = measure()
    if (!found) return
    const next = { x: found.x, w: found.w }
    const previous = id ? remembered.get(id) : undefined
    const slideFromMemory = !ready && previous != null && (previous.x !== next.x || previous.w !== next.w)
    if (id) remembered.set(id, next)
    if (slideFromMemory && previous) {
      write(found.root, previous)
      pending.current = next
      setReady(true)
      return
    }
    if (pending.current) return
    write(found.root, next)
    if (!ready) setReady(true)
    const left = found.active.offsetLeft
    const right = left + found.active.offsetWidth
    if (left < found.root.scrollLeft || right > found.root.scrollLeft + found.root.clientWidth) {
      found.root.scrollTo({ left: Math.max(0, left - 16), behavior: ready ? 'smooth' : 'auto' })
    }
  }, [activeKey, id, measure, ready])

  useLayoutEffect(() => {
    if (!ready || !pending.current) return
    const root = barRef.current
    const next = pending.current
    pending.current = null
    if (!root) return
    write(root, next)
  }, [ready])

  useEffect(() => {
    const root = barRef.current
    if (!root) return
    const observer = new ResizeObserver(() => {
      const found = measure()
      if (!found || pending.current) return
      const next = { x: found.x, w: found.w }
      write(found.root, next)
      if (id) remembered.set(id, next)
    })
    observer.observe(root)
    return () => observer.disconnect()
  }, [id, measure])

  return { barRef, ready }
}
