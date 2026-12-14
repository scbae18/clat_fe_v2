'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import TabIndicator from '@/components/common/TabIndicator/TabIndicator'
import { tabBarMotion } from '@/components/common/TabIndicator/tabIndicator.css'
import { useTabIndicator } from '@/components/common/TabIndicator/useTabIndicator'
import * as styles from '../alimtalkSettings.css'

const TABS = [
  {
    href: '/alimtalk/broadcast',
    label: '공지 보내기',
    match: (p: string) => p.startsWith('/alimtalk/broadcast'),
  },
  {
    href: '/alimtalk/history',
    label: '보낸 문자',
    match: (p: string) => p.startsWith('/alimtalk/history'),
  },
] as const

export function AlimtalkPageHeader() {
  return (
    <header className={styles.pageHeader}>
      <h1 className={styles.pageTitle}>알림톡</h1>
      <AlimtalkTabs />
    </header>
  )
}

export function AlimtalkTabs() {
  const pathname = usePathname()
  const active = TABS.find((tab) => tab.match(pathname))?.href ?? TABS[0].href
  const { barRef, ready } = useTabIndicator(active, 'alimtalk-tabs')

  return (
    <div className={`${styles.tabRow} ${tabBarMotion}`} ref={barRef}>
      {TABS.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          data-tab-active={tab.match(pathname) ? 'true' : 'false'}
          className={`${styles.tabLink} ${tab.match(pathname) ? styles.tabActive : styles.tabInactive}`}
          data-tour={
            tab.href === '/alimtalk/history'
              ? 'alimtalk-tab-history'
              : tab.href === '/alimtalk/broadcast'
                ? 'alimtalk-tab-broadcast'
                : undefined
          }
        >
          {tab.label}
        </Link>
      ))}
      <TabIndicator ready={ready} />
    </div>
  )
}
