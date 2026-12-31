'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import AttendanceFloatingBar from './AttendanceFloatingBar'
import AttendanceDetailModal from './AttendanceDetailModal'
import AttendanceEndedModal from './AttendanceEndedModal'
import ConfirmModal from '@/components/mobile/ResponsiveConfirmModal'
import { useIsPhone } from '@/hooks/useIsPhone'
import * as mobile from './MobileAttendance.css'
import { useAttendanceFloatingBar } from '@/hooks/attendance/useAttendanceFloatingBar'
import { attendanceBarGapVar } from '@/styles/layoutVars.css'
import { breakpoint } from '@/styles/tokens/breakpoints'
import { BAR_ENTER_Y, barEnterTransition } from './attendanceBarMotion'
import { barMotionStyle } from './AttendanceFloatingBar.css'
import { slotInnerStyle, slotStyle } from './AttendanceFloatingBarHost.css'

function syncAttendanceClearance(slot: HTMLElement | null) {
  const shell = document.querySelector<HTMLElement>('[data-attendance-bar]')
  if (!shell) return
  if (!slot) {
    shell.style.removeProperty(attendanceBarGapVar)
    return
  }
  const phone = window.matchMedia(`(max-width: ${breakpoint.phoneMax}px)`).matches
  const bottomOffset = phone ? 12 : 32
  const height = slot.getBoundingClientRect().height
  shell.style.setProperty(
    attendanceBarGapVar,
    `${Math.ceil(height + bottomOffset + 12)}px`,
  )
}

export default function AttendanceFloatingBarHost() {
  const bar = useAttendanceFloatingBar()
  const slotRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const shared = bar.active?.method === 'SHARED'
  const reduceMotion = useReducedMotion()
  const isPhone = useIsPhone()

  useEffect(() => {
    const slot = slotRef.current
    if (!bar.active || !slot) {
      syncAttendanceClearance(null)
      return
    }
    const apply = () => syncAttendanceClearance(slot)
    apply()
    const observer = new ResizeObserver(apply)
    observer.observe(slot)
    window.addEventListener('resize', apply)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', apply)
      syncAttendanceClearance(null)
    }
  }, [bar.active, isPhone])

  return (
    <>
      {bar.active && isPhone ? (
        <div className={mobile.pillSlot}>
          <button
            type="button"
            className={mobile.pill}
            aria-haspopup="dialog"
            aria-label={`${bar.active.className} 출결 중, 남은 시간 ${bar.remainingLabel}. 출결 현황 보기`}
            onClick={() => bar.setDetailOpen(true)}
          >
            <span className={mobile.pillText}>{bar.active.className} 출결 중</span>
            <span className={mobile.pillTime}>{bar.remainingLabel}</span>
          </button>
        </div>
      ) : null}
      {bar.active && isPhone === false ? (
        <div className={slotStyle} ref={slotRef}>
          <motion.div
            className={`${slotInnerStyle} ${barMotionStyle}`}
            initial={reduceMotion ? false : { opacity: 0, y: BAR_ENTER_Y }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion ? { duration: 0 } : barEnterTransition}
          >
            <AttendanceFloatingBar
              classLabel={bar.active.className}
              code={bar.active.code}
              presentCount={bar.present}
              lateCount={bar.late}
              absentCount={bar.absent}
              remainingLabel={bar.remainingLabel}
              hideCode={shared}
              onDetail={() => bar.setDetailOpen(true)}
              onEnd={() => bar.setEndConfirmOpen(true)}
              onReopenKiosk={
                shared
                  ? () => router.push(`/attendance/kiosk/${bar.active!.sessionId}`)
                  : undefined
              }
            />
          </motion.div>
        </div>
      ) : null}

      {bar.active ? (
        <AttendanceDetailModal
          isOpen={bar.detailOpen}
          onClose={() => bar.setDetailOpen(false)}
          sessionId={bar.active.sessionId}
          className={bar.active.className}
          onRequestEnd={() => {
            bar.setEndConfirmOpen(true)
          }}
          onReopenKiosk={
            shared
              ? () => {
                  bar.setDetailOpen(false)
                  router.push(`/attendance/kiosk/${bar.active!.sessionId}`)
                }
              : undefined
          }
        />
      ) : null}

      <ConfirmModal
        isOpen={bar.endConfirmOpen}
        onClose={() => bar.setEndConfirmOpen(false)}
        onConfirm={() => void bar.handleEnd()}
        title="출결을 종료할까요?"
        descriptions={['종료 후에는 같은 수업에서 출결을 다시 시작할 수 없어요.']}
        confirmLabel="종료"
        confirmVariant="danger"
        tour="attendance-end-confirm"
      />

      {bar.endedSummary ? (
        <AttendanceEndedModal
          isOpen={true}
          onClose={() => bar.setEndedSummary(null)}
          lessonRecordId={bar.endedSummary.lessonRecordId}
          presentCount={bar.endedSummary.present}
          lateCount={bar.endedSummary.late}
          absentCount={bar.endedSummary.absent}
        />
      ) : null}
    </>
  )
}
