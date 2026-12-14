'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import * as tools from '../lessonTools.css'

const TABS = [
  {
    href: '/template',
    label: '수업 템플릿',
    match: (pathname: string) => pathname === '/template' || pathname === '/template/',
  },
  {
    href: '/ai',
    label: 'AI 조교',
    match: (pathname: string) => pathname === '/ai' || pathname === '/ai/',
  },
  {
    href: '/tools/greeting',
    label: '인사말',
    match: (pathname: string) => pathname.startsWith('/tools/greeting'),
  },
  {
    href: '/alimtalk/test',
    label: '테스트',
    match: (pathname: string) => pathname.startsWith('/alimtalk/test'),
  },
] as const

export function LessonToolsHeader({ action }: { action?: ReactNode }) {
  const pathname = usePathname()

  return (
    <header className={tools.pageHeader}>
      <div className={tools.titleRow}>
        <h1 className={tools.title}>수업 도구</h1>
        {action}
      </div>
      <div className={tools.tabBar}>
        {TABS.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className={`${tools.tab} ${tab.match(pathname) ? tools.tabActive : ''}`}
          >
            {tab.label}
          </Link>
        ))}
      </div>
    </header>
  )
}
