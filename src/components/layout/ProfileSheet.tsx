'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import FeedbackModal from '@/components/help/FeedbackModal/FeedbackModal'
import { MobileDialog, MobileIcon, MobileSheet } from '@/components/mobile/MobileUi'
import { isEnforcedBilling, planMessageRemaining } from '@/lib/billingView'
import { billingService } from '@/services/billing'
import { useLogout } from '@/hooks/useLogout'
import { PROFILE_LINKS } from '@/lib/mobileNav'
import { useUiStore } from '@/stores/uiStore'
import { useUserStore } from '@/stores/userStore'
import * as styles from './ProfileSheet.css'

function BillingRow({ onClose }: { onClose: () => void }) {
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
    <Link href="/me" className={styles.billingRow} onClick={onClose}>
      <span className={styles.billingPlan}>{me.plan.name}</span>
      <span className={styles.billingLine}>
        {messageLine} · {studentLine}
      </span>
    </Link>
  )
}

export default function ProfileSheet() {
  const open = useUiStore((s) => s.profileMenuOpen)
  const setOpen = useUiStore((s) => s.setProfileMenuOpen)
  const name = useUserStore((s) => s.user?.name?.trim() || '선생님')
  const logout = useLogout()
  const [logoutOpen, setLogoutOpen] = useState(false)
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <MobileSheet open={open} onClose={close} label="프로필 메뉴" gap="md">
        <Link href="/me" className={styles.profile} onClick={close}>
          <span className={styles.avatar} aria-hidden>
            {name.slice(0, 1)}
          </span>
          <span className={styles.profileText}>
            <span className={styles.name}>{name}</span>
            <span className={styles.profileSub}>내 정보 보기</span>
          </span>
        </Link>
        <BillingRow onClose={close} />
        <nav className={styles.menu} aria-label="프로필 메뉴 목록">
          {PROFILE_LINKS.map(({ href, label, icon }) => (
            <Link key={href} href={href} className={styles.item} onClick={close}>
              <MobileIcon name={icon} size={24} />
              <span className={styles.itemLabel}>{label}</span>
              <MobileIcon name="menu-chevron" size={16} />
            </Link>
          ))}
          <button
            type="button"
            className={styles.item}
            onClick={() => {
              close()
              setFeedbackOpen(true)
            }}
          >
            <MobileIcon name="menu-feedback" size={24} />
            <span className={styles.itemLabel}>의견 보내기</span>
            <MobileIcon name="menu-chevron" size={16} />
          </button>
          <button
            type="button"
            className={`${styles.item} ${styles.logout}`}
            onClick={() => {
              close()
              setLogoutOpen(true)
            }}
          >
            <MobileIcon name="menu-logout" size={24} />
            <span className={styles.itemLabel}>로그아웃</span>
          </button>
        </nav>
      </MobileSheet>
      {feedbackOpen ? <FeedbackModal isOpen onClose={() => setFeedbackOpen(false)} /> : null}
      <MobileDialog
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        onConfirm={() => void logout()}
        title="로그아웃"
        description="로그아웃 하시겠습니까?"
        confirmLabel="로그아웃"
        tone="danger"
      />
    </>
  )
}
