'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { TutorialReplayButton } from '@/features/tutorial/TutorialProvider'
import { screenForPath } from '@/features/tutorial/tutorialSteps'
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

export function AlimtalkTabs() {
  const pathname = usePathname()
  const screen = screenForPath(pathname)

  return (
    <div className={styles.tabRowSticky}>
      <div className={styles.tabRow}>
        {TABS.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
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
        <div className={styles.replaySlot}>
          {screen ? <TutorialReplayButton screen={screen} /> : null}
        </div>
      </div>
    </div>
  )
}
