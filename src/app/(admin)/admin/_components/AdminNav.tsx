'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  Shield,
  Megaphone,
  ScrollText,
  Bell,
  CreditCard,
  CircleHelp,
  MessagesSquare,
} from 'lucide-react'
import LogoSymbol from '@/assets/logo/logo-symbol.svg'
import * as styles from '../admin.css'

const GROUPS = [
  {
    label: '오늘',
    items: [{ href: '/admin', label: '대시보드', icon: LayoutDashboard, exact: true }],
  },
  {
    label: '사람',
    items: [{ href: '/admin/users', label: '사용자 관리', icon: Users }],
  },
  {
    label: '돈',
    items: [{ href: '/admin/billing', label: '요금제', icon: CreditCard }],
  },
  {
    label: '안내',
    items: [
      { href: '/admin/notices', label: '안내 알림톡', icon: Bell },
      { href: '/admin/updates', label: '업데이트 모달', icon: Megaphone },
      { href: '/admin/help-notices', label: '도움말 공지', icon: CircleHelp },
      { href: '/admin/help-feedback', label: '의견', icon: MessagesSquare },
    ],
  },
  {
    label: '기록',
    items: [
      { href: '/admin/actions', label: '조치 기록', icon: ScrollText },
      { href: '/admin/alimtalk', label: '알림톡', icon: MessageSquare },
    ],
  },
] as const

function isActive(pathname: string, href: string, exact?: boolean): boolean {
  if (exact) return pathname === href
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function AdminNav({ name }: { name: string }) {
  const pathname = usePathname()

  useEffect(() => {
    const activeLink = document.querySelector<HTMLElement>('[data-admin-nav="active"]')
    activeLink?.scrollIntoView({ inline: 'center', block: 'nearest' })
  }, [pathname])

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brandWrap}>
        <Link href="/admin" className={styles.brandLink} aria-label="CLAT 관리자 홈">
          <LogoSymbol width={32} height={32} aria-hidden />
          <div>
            <p className={styles.brandTitle}>CLAT</p>
            <p className={styles.brandSub}>{name}</p>
          </div>
        </Link>
        <Link href="/home" className={styles.mobileAppLink}>
          선생님 앱
        </Link>
      </div>
      <nav className={styles.nav}>
        {GROUPS.map((group) => (
          <div key={group.label} className={styles.navGroup}>
            <p className={styles.navGroupLabel}>{group.label}</p>
            {group.items.map((item) => {
              const active = isActive(pathname, item.href, 'exact' in item ? item.exact : false)
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={styles.navLink[active ? 'active' : 'idle']}
                  aria-current={active ? 'page' : undefined}
                  data-admin-nav={active ? 'active' : undefined}
                >
                  <Icon size={20} strokeWidth={active ? 2.25 : 2} />
                  {item.label}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>
      <div className={styles.sidebarFooter}>
        <div className={styles.footerLabel}>
          <Shield size={16} strokeWidth={2} />
          <span className={styles.footerLabelText}>{name}</span>
        </div>
        <p className={styles.footerHint}>내부 운영입니다. 선생님 앱 메뉴에는 나오지 않습니다.</p>
        <Link href="/home" className={styles.teacherAppLink}>
          선생님 앱으로
        </Link>
      </div>
    </aside>
  )
}
