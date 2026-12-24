'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import TabIndicator from '@/components/common/TabIndicator/TabIndicator'
import { tabBarMotion } from '@/components/common/TabIndicator/tabIndicator.css'
import { useTabIndicator } from '@/components/common/TabIndicator/useTabIndicator'
import * as tools from '../lessonTools.css'

const TABS = [
  {
    href: '/template',
    label: '수업 템플릿',
    match: (pathname: string) => pathname === '/template' || pathname === '/template/',
  },
  {
    href: '/ai',
    label: 'AI 피드백',
    match: (pathname: string) => pathname === '/ai' || pathname === '/ai/',
  },
  {
    href: '/tools/greeting',
    label: '인사말',
    match: (pathname: string) => pathname.startsWith('/tools/greeting'),
  },
  {
    href: '/tools/dashboard',
    label: '학습 대시보드',
    match: (pathname: string) => pathname.startsWith('/tools/dashboard'),
  },
  {
    href: '/alimtalk/test',
    label: '테스트',
    match: (pathname: string) => pathname.startsWith('/alimtalk/test'),
  },
] as const

export function LessonToolsHeader({ action }: { action?: ReactNode }) {
  const pathname = usePathname()
  const active = TABS.find((tab) => tab.match(pathname))?.href ?? TABS[0].href
  const { barRef, ready } = useTabIndicator(active, 'lesson-tools-tabs')

  return (
    <header className={tools.pageHeader}>
      <div className={tools.titleRow}>
        <h1 className={tools.title}>수업 도구</h1>
      </div>
      <div className={`${tools.tabBar} ${tabBarMotion}`} ref={barRef}>
        {TABS.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            data-tab-active={tab.match(pathname) ? 'true' : 'false'}
            className={`${tools.tab} ${tab.match(pathname) ? tools.tabActive : ''}`}
          >
            {tab.label}
          </Link>
        ))}
        {action ? <div className={tools.saveWrap}>{action}</div> : null}
        <TabIndicator ready={ready} />
      </div>
    </header>
  )
}
