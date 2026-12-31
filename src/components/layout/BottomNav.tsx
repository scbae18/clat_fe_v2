'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MobileIcon } from '@/components/mobile/MobileUi'
import { getActivePhoneTab, PHONE_NAV_TABS } from '@/lib/mobileNav'
import * as styles from './BottomNav.css'

export default function BottomNav() {
  const pathname = usePathname() ?? ''
  const active = getActivePhoneTab(pathname)

  return (
    <nav className={styles.navStyle} aria-label="모바일 메뉴">
      <div className={styles.pillStyle}>
        {PHONE_NAV_TABS.map((tab) => {
          const isActive = active === tab.id
          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`${styles.itemStyle}${isActive ? ` ${styles.itemActiveStyle}` : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className={styles.iconStyle}>
                <MobileIcon name={isActive ? `${tab.icon}-on` : tab.icon} size={22} />
              </span>
              {tab.label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
