'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import ConfirmModal from '@/components/common/ConfirmModal'
import { isEnforcedBilling, planMessageRemaining } from '@/lib/billingView'
import { billingService } from '@/services/billing'
import { useLogout } from '@/hooks/useLogout'
import { isAlimtalkNavPath, isLessonToolsPath, MORE_LINKS } from '@/lib/mobileNav'
import ClipboardToolsIcon from '@/assets/icons/icon-clipboard-tools.svg'
import AlimtalkIcon from '@/assets/icons/icon-alimtalk.svg'
import HelpIcon from '@/assets/icons/icon-help.svg'
import UsersIcon from '@/assets/icons/icon-users.svg'
import LogoutIcon from '@/assets/icons/icon-logout.svg'
import { useRegisterModal } from '@/components/common/Modal/useRegisterModal'
import * as styles from './MoreSheet.css'

const LINK_ICONS = {
  '/template': ClipboardToolsIcon,
  '/alimtalk/broadcast': AlimtalkIcon,
  '/help': HelpIcon,
  '/me': UsersIcon,
} as const

function MoreBillingRow({ onClose }: { onClose: () => void }) {
  const meQuery = useQuery({
    queryKey: ['billing', 'me'],
    queryFn: () => billingService.me(),
    refetchOnWindowFocus: false,
    retry: false,
  })
  const me = meQuery.data
  if (!isEnforcedBilling(me)) return null
  const remaining = planMessageRemaining(me)
  const messageLine =
    remaining == null ? '알림톡 제한 없음' : `알림톡 ${remaining.toLocaleString('ko-KR')}통 남음`
  const studentLine =
    me.students.limit == null
      ? `학생 ${me.students.count}명`
      : `학생 ${me.students.count} / ${me.students.limit}명`
  return (
    <Link href="/me" className={styles.billingRowStyle} onClick={onClose}>
      <span className={styles.billingPlanStyle}>{me.plan.name}</span>
      <span className={styles.billingLineStyle}>
        {messageLine} · {studentLine}
      </span>
    </Link>
  )
}

interface MoreSheetProps {
  open: boolean
  onClose: () => void
}

export default function MoreSheet({ open, onClose }: MoreSheetProps) {
  const pathname = usePathname() ?? ''
  const logout = useLogout()
  const [logoutOpen, setLogoutOpen] = useState(false)
  useRegisterModal(open)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <>
      <div className={styles.overlayStyle} onClick={onClose} aria-hidden />
      <div className={styles.sheetStyle} role="dialog" aria-label="더보기 메뉴">
        <div className={styles.handleStyle} />
        <MoreBillingRow onClose={onClose} />
        {MORE_LINKS.map(({ href, label }) => {
          const Icon = LINK_ICONS[href]
          const isActive =
            href === '/template'
              ? isLessonToolsPath(pathname)
              : href.startsWith('/alimtalk')
                ? isAlimtalkNavPath(pathname)
                : pathname === href || pathname.startsWith(`${href}/`)
          return (
            <Link
              key={href}
              href={href}
              className={`${styles.itemStyle}${isActive ? ` ${styles.itemActiveStyle}` : ''}`}
              onClick={onClose}
            >
              <Icon width={20} height={20} />
              {label}
            </Link>
          )
        })}
        <button
          type="button"
          className={`${styles.itemStyle} ${styles.logoutStyle}`}
          onClick={() => setLogoutOpen(true)}
        >
          <LogoutIcon width={20} height={20} />
          로그아웃
        </button>
      </div>
      <ConfirmModal
        isOpen={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        onConfirm={async () => {
          await logout()
        }}
        title="로그아웃"
        descriptions={['로그아웃 하시겠습니까?']}
        confirmLabel="로그아웃"
        confirmVariant="danger"
      />
    </>
  )
}
