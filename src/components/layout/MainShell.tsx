'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Sidebar from '@/components/common/Sidebar'
import { ToastContainer } from '@/components/common/Toast'
import UserInitializer from '@/components/common/UserInitializer'
import AttendanceFloatingBarHost from '@/components/attendance/AttendanceFloatingBarHost'
import WhatsNewModalHost from '@/components/whats-new/WhatsNewModal/WhatsNewModalHost'
import IdentityVerificationModal from '@/components/auth/IdentityVerificationModal'
import LegalConsentModal from '@/components/auth/LegalConsentModal'
import SocialLinkOfferModal from '@/components/auth/SocialLinkOfferModal'
import GrantNoticeHost from '@/components/billing/GrantNoticeHost'
import BenefitNoticeHost from '@/components/billing/BenefitNoticeHost'
import PastDueNoticeHost from '@/components/billing/PastDueNoticeHost'
import BillingProgressHost from '@/components/billing/BillingProgressHost'
import BillingCardReturnHost from '@/components/billing/BillingCardReturnHost'
import HelpChat from '@/components/help/HelpChat/HelpChat'
import FirstRunNoticeSync from './FirstRunNoticeSync'
import { useUiStore } from '@/stores/uiStore'
import { useUserStore } from '@/stores/userStore'
import { useAttendanceSessionStore } from '@/stores/attendanceSessionStore'
import { isLessonDetailPath } from '@/lib/mobileNav'
import BottomNav from './BottomNav'
import MobileTopBar from './MobileTopBar'
import MoreSheet from './MoreSheet'
import { mainStyle, shellStyle } from './MainShell.css'

export default function MainShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? ''
  const needsLegalConsent = useUserStore((s) => Boolean(s.user?.needs_legal_consent))
  const sidebarCollapsed = useUiStore((s) => s.sidebarCollapsed)
  const hydrateSidebar = useUiStore((s) => s.hydrateSidebar)
  const attendanceActive = useAttendanceSessionStore((s) => Boolean(s.active))
  const [moreOpen, setMoreOpen] = useState(false)

  useEffect(() => {
    hydrateSidebar()
  }, [hydrateSidebar])

  useEffect(() => {
    setMoreOpen(false)
  }, [pathname])

  return (
    <div
      className={shellStyle}
      data-sidebar-collapsed={sidebarCollapsed ? 'true' : 'false'}
      data-lesson-footer={isLessonDetailPath(pathname) ? 'true' : 'false'}
      data-attendance-bar={attendanceActive ? 'true' : 'false'}
    >
      <UserInitializer />
      <FirstRunNoticeSync />
      <Sidebar />
      <MobileTopBar />
      <main className={mainStyle}>{needsLegalConsent ? null : children}</main>
      <BottomNav moreOpen={moreOpen} onMoreToggle={() => setMoreOpen((v) => !v)} />
      <MoreSheet open={moreOpen} onClose={() => setMoreOpen(false)} />
      <HelpChat />
      <ToastContainer />
      <AttendanceFloatingBarHost />
      <WhatsNewModalHost />
      <IdentityVerificationModal />
      <LegalConsentModal />
      <SocialLinkOfferModal />
      <GrantNoticeHost />
      <BenefitNoticeHost />
      <PastDueNoticeHost />
      <BillingProgressHost />
      <BillingCardReturnHost />
    </div>
  )
}
