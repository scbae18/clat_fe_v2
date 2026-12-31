'use client'

import { useEffect } from 'react'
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
import {
  isAlimtalkNavPath,
  isClassDetailPath,
  isHomePath,
  isLessonDetailPath,
  isLessonToolsPath,
  isManagementNavPath,
  isProfileScreenPath,
} from '@/lib/mobileNav'
import { useIsPhone } from '@/hooks/useIsPhone'
import { trackMobilePath } from '@/hooks/useMobileBack'
import BottomNav from './BottomNav'
import MobileTopBar from './MobileTopBar'
import ProfileSheet from './ProfileSheet'
import { mainStyle, shellStyle } from './MainShell.css'

export default function MainShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? ''
  const needsLegalConsent = useUserStore((s) => Boolean(s.user?.needs_legal_consent))
  const sidebarCollapsed = useUiStore((s) => s.sidebarCollapsed)
  const hydrateSidebar = useUiStore((s) => s.hydrateSidebar)
  const attendanceActive = useAttendanceSessionStore((s) => Boolean(s.active))
  const setProfileMenuOpen = useUiStore((s) => s.setProfileMenuOpen)
  const onHome = isHomePath(pathname)
  const isPhone = useIsPhone()
  const onLessonDetail = isLessonDetailPath(pathname)
  const onLesson = pathname === '/lesson' || onLessonDetail
  const onAlimtalk = isAlimtalkNavPath(pathname)
  const onManagement = isManagementNavPath(pathname)
  const onTools = isLessonToolsPath(pathname)
  const onProfile = isProfileScreenPath(pathname)
  const mobileSubScreen = useUiStore((s) => s.mobileSubScreen)
  const subScreen = (mobileSubScreen && onAlimtalk) || isClassDetailPath(pathname) || onProfile
  const hideChrome = (onLessonDetail || subScreen) && isPhone === true

  useEffect(() => {
    hydrateSidebar()
  }, [hydrateSidebar])

  useEffect(() => {
    trackMobilePath(pathname)
    setProfileMenuOpen(false)
  }, [pathname, setProfileMenuOpen])

  return (
    <div
      className={shellStyle}
      data-home={onHome ? 'true' : 'false'}
      data-sidebar-collapsed={sidebarCollapsed ? 'true' : 'false'}
      data-lesson={onLesson ? 'true' : 'false'}
      data-lesson-footer={onLessonDetail ? 'true' : 'false'}
      data-alimtalk={onAlimtalk ? 'true' : 'false'}
      data-management={onManagement ? 'true' : 'false'}
      data-tools={onTools ? 'true' : 'false'}
      data-profile={onProfile ? 'true' : 'false'}
      data-sub-screen={subScreen ? 'true' : 'false'}
      data-attendance-bar={attendanceActive ? 'true' : 'false'}
    >
      <UserInitializer />
      <FirstRunNoticeSync />
      <Sidebar />
      {onHome || onLesson || onAlimtalk || onManagement || onTools || onProfile ? null : <MobileTopBar />}
      <main className={mainStyle}>{needsLegalConsent ? null : children}</main>
      {hideChrome || (onTools && isPhone === true) ? null : <BottomNav />}
      <ProfileSheet />
      {onProfile ? <HelpChat hideLauncher={hideChrome} /> : hideChrome ? null : <HelpChat />}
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
