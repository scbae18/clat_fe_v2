'use client'

import { useEffect, useState } from 'react'
import { tabPanelEnter, tabPanelLeave } from './tabIndicator.css'

export function useTabPanelMotion<T extends string>(tab: T) {
  const [viewTab, setViewTab] = useState(tab)
  const [motion, setMotion] = useState<'idle' | 'leave' | 'enter'>('idle')

  useEffect(() => {
    if (tab === viewTab) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setViewTab(tab)
      setMotion('idle')
      return
    }
    setMotion('leave')
    const timer = window.setTimeout(() => {
      setViewTab(tab)
      setMotion('enter')
    }, 160)
    return () => window.clearTimeout(timer)
  }, [tab, viewTab])

  const panelMotionClass = motion === 'leave' ? tabPanelLeave : motion === 'enter' ? tabPanelEnter : ''

  return { viewTab, panelMotionClass }
}
