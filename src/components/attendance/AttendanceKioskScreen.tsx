'use client'

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import { AnimatePresence, motion, useAnimation, useReducedMotion } from 'framer-motion'

import { attendanceService, type AttendanceCheckStatus } from '@/services/attendance'
import { isAxiosError } from '@/lib/api/http'
import { formatAttendanceRemaining, useRemainingSeconds } from '@/hooks/attendance/attendanceTime'
import { colors } from '@/styles/tokens/colors'
import BackspaceIcon from '@/assets/icons/attendance/icon-backspace.svg'
import BackspaceMobileIcon from '@/assets/icons/attendance/icon-backspace-mobile.svg'
import AttendanceSuccessIcon from './AttendanceSuccessIcon'
import {
  digitPopAnimate,
  digitPopInitial,
  digitPopTransition,
  errorColorTransition,
  errorShakeTransition,
  errorShakeX,
  errorTextTransition,
  KEY_PRESS_SCALE,
  keyPressTransition,
  successCardAnimate,
  successCardExit,
  successCardInitial,
  successCardTransition,
  successDimTransition,
  successExitTransition,
} from './attendanceKioskMotion'
import * as styles from './AttendanceKioskScreen.css'

type KioskSnapshot = Awaited<ReturnType<typeof attendanceService.getKioskSession>>

type Overlay =
  | { kind: 'none' }
  | { kind: 'pick'; last4: string; candidates: Array<{ student_id: number; student_name: string }> }
  | {
      kind: 'success'
      studentName: string
      status: AttendanceCheckStatus
      checkedAt: string
      className: string
    }

type DigitTone = 'idle' | 'success' | 'error'

const KEYS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
] as const

function formatLessonHeading(raw: string) {
  const d = new Date(raw)
  if (Number.isNaN(d.getTime())) return raw
  return `${format(d, 'M월 d일(E)', { locale: ko })} 출결 중`
}

function formatClock(iso: string) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return format(d, 'HH:mm')
}

function errorCode(err: unknown): string | undefined {
  if (!isAxiosError(err)) return undefined
  const data = err.response?.data as { error?: { code?: string } } | undefined
  return data?.error?.code
}

function KeyButton({
  className,
  onClick,
  children,
  ariaLabel,
  reduceMotion,
}: {
  className: string
  onClick: () => void
  children: ReactNode
  ariaLabel?: string
  reduceMotion: boolean | null
}) {
  return (
    <motion.button
      type="button"
      className={className}
      onClick={onClick}
      aria-label={ariaLabel}
      whileTap={reduceMotion ? undefined : { scale: KEY_PRESS_SCALE }}
      transition={keyPressTransition}
    >
      {children}
    </motion.button>
  )
}

export default function AttendanceKioskScreen({ sessionId }: { sessionId: number }) {
  const router = useRouter()
  const reduceMotion = useReducedMotion()
  const shakeControls = useAnimation()
  const [snapshot, setSnapshot] = useState<KioskSnapshot | null>(null)
  const [digits, setDigits] = useState('')
  const [tone, setTone] = useState<DigitTone>('idle')
  const [errorKind, setErrorKind] = useState<'unknown' | 'already' | null>(null)
  const [overlay, setOverlay] = useState<Overlay>({ kind: 'none' })
  const [busy, setBusy] = useState(false)
  const resetTimer = useRef<number | null>(null)
  const remaining = useRemainingSeconds(snapshot?.expires_at ?? null)

  const goLesson = useCallback(
    (lessonRecordId?: number) => {
      const id = lessonRecordId ?? snapshot?.lesson_record_id
      if (id) router.push(`/lesson/${id}`)
      else router.push('/lesson')
    },
    [router, snapshot?.lesson_record_id],
  )

  const load = useCallback(async () => {
    try {
      const next = await attendanceService.getKioskSession(sessionId)
      setSnapshot(next)
      if (!next.is_active) goLesson(next.lesson_record_id)
    } catch (err) {
      const status = isAxiosError(err) ? err.response?.status : undefined
      if (status === 404 || status === 422) goLesson()
    }
  }, [goLesson, sessionId])

  useEffect(() => {
    void load()
    const id = window.setInterval(() => void load(), 2000)
    return () => window.clearInterval(id)
  }, [load])

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current)
    }
  }, [])

  useEffect(() => {
    if (tone === 'error' && !reduceMotion) {
      void shakeControls.start({ x: errorShakeX, transition: errorShakeTransition })
      return
    }
    void shakeControls.start({ x: 0, transition: { duration: 0 } })
  }, [reduceMotion, shakeControls, tone])

  const clearSoon = (ms: number) => {
    if (resetTimer.current) window.clearTimeout(resetTimer.current)
    resetTimer.current = window.setTimeout(() => {
      setDigits('')
      setTone('idle')
      setErrorKind(null)
      setOverlay({ kind: 'none' })
      setBusy(false)
    }, ms)
  }

  const submit = async (last4: string, studentId?: number) => {
    setBusy(true)
    try {
      const res = await attendanceService.submitKioskCheck(sessionId, last4, studentId)
      if (res.need_pick) {
        setOverlay({ kind: 'pick', last4: res.last4, candidates: res.candidates })
        setBusy(false)
        return
      }
      setTone('success')
      setOverlay({
        kind: 'success',
        studentName: res.student_name,
        status: res.status,
        checkedAt: res.checked_at,
        className: res.class_name,
      })
      void load()
      clearSoon(3000)
    } catch (err) {
      const code = errorCode(err)
      setTone('error')
      setErrorKind(code === 'ALREADY_CHECKED_IN' ? 'already' : 'unknown')
      setOverlay({ kind: 'none' })
      clearSoon(2000)
    }
  }

  const pressDigit = (digit: string) => {
    if (busy || overlay.kind !== 'none' || tone !== 'idle') return
    if (digits.length >= 4) return
    const next = `${digits}${digit}`
    setDigits(next)
    if (next.length === 4) void submit(next)
  }

  const pressBack = () => {
    if (busy || overlay.kind !== 'none' || tone !== 'idle') return
    setDigits((cur) => cur.slice(0, -1))
  }

  const pressClear = () => {
    if (busy || overlay.kind === 'success') return
    if (resetTimer.current) window.clearTimeout(resetTimer.current)
    setDigits('')
    setTone('idle')
    setErrorKind(null)
    setOverlay({ kind: 'none' })
    setBusy(false)
  }

  const boxClass = (index: number) => {
    const filled = index < digits.length
    const active = tone === 'idle' && index === digits.length
    const toneClass =
      tone === 'error'
        ? styles.boxErrorStyle
        : tone === 'success'
          ? styles.boxSuccessStyle
          : filled
            ? styles.boxFilledStyle
            : active
              ? styles.boxActiveStyle
              : styles.boxIdleStyle
    return `${styles.boxBaseStyle} ${toneClass}`
  }

  const boxRestColors = (index: number) => {
    const filled = index < digits.length
    const active = tone === 'idle' && index === digits.length
    if (tone === 'success') {
      return { backgroundColor: colors.white, borderColor: colors.success500, color: colors.gray900 }
    }
    if (filled) {
      return { backgroundColor: colors.white, borderColor: colors.primary500, color: colors.gray900 }
    }
    if (active) {
      return { backgroundColor: colors.white, borderColor: colors.primary500, color: colors.gray900 }
    }
    return { backgroundColor: colors.white, borderColor: colors.gray100, color: colors.gray900 }
  }

  const recentMobile = snapshot?.recent[0]
  const heading = snapshot ? formatLessonHeading(snapshot.lesson_date) : '출결 중'
  const remainingLabel = formatAttendanceRemaining(remaining)

  const errorCopy = useMemo(() => {
    if (errorKind === 'already') {
      return {
        title: '이미 출결 처리되었습니다.',
        desktop: '2초 뒤 지워져요.',
        mobile: '다시 확인하고 눌러 주세요.',
      }
    }
    return {
      title: '이 번호로 등록된 학생이 없어요.',
      desktop: '번호를 다시 확인하고 눌러 주세요. 2초 뒤 지워져요.',
      mobile: '다시 확인하고 눌러 주세요.',
    }
  }, [errorKind])

  return (
    <div className={styles.pageStyle}>
      <div className={styles.topBarStyle}>
        <div className={styles.classClusterStyle}>
          <span className={styles.classPillStyle}>{snapshot?.class_name || '반'}</span>
          <p className={styles.dateTitleStyle}>{heading}</p>
        </div>
        <p className={styles.mobileTimerStyle}>남은 시간 {remainingLabel}</p>
        <div className={styles.spacerStyle} />
        <div className={styles.timerWrapStyle}>
          <p className={styles.timerLabelStyle}>남은 시간</p>
          <p className={styles.timerValueStyle}>{remainingLabel}</p>
        </div>
        <button type="button" className={styles.closeBtnStyle} onClick={() => goLesson()}>
          출석 화면 닫기
        </button>
        <button type="button" className={styles.mobileCloseStyle} onClick={() => goLesson()}>
          닫기
        </button>
      </div>

      <div className={styles.bodyStyle}>
        <div className={styles.leftStyle}>
          <div className={styles.headingWrapStyle}>
            <h1 className={styles.headingStyle}>
              전화번호 끝자리
              <br />
              4자리를 눌러 주세요
            </h1>
            <p className={styles.headingSubStyle}>4자리를 다 누르면 바로 출석돼요.</p>
          </div>

          <motion.div
            className={styles.boxesRowStyle}
            animate={shakeControls}
            initial={{ x: 0 }}
          >
            {[0, 1, 2, 3].map((index) => (
              <motion.div
                key={index}
                className={boxClass(index)}
                animate={
                  reduceMotion
                    ? undefined
                    : tone === 'error'
                      ? {
                          backgroundColor: colors.error50,
                          borderColor: colors.error500,
                          color: colors.error500,
                        }
                      : boxRestColors(index)
                }
                transition={reduceMotion ? { duration: 0 } : errorColorTransition}
              >
                {digits[index] ? (
                  <motion.span
                    key={`${index}-${digits[index]}`}
                    className={styles.digitPopStyle}
                    initial={reduceMotion ? false : digitPopInitial}
                    animate={digitPopAnimate}
                    transition={reduceMotion ? { duration: 0 } : digitPopTransition}
                  >
                    {digits[index]}
                  </motion.span>
                ) : (
                  ''
                )}
              </motion.div>
            ))}
          </motion.div>

          {errorKind ? (
            <motion.div
              className={styles.errorBlockStyle}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={reduceMotion ? { duration: 0 } : errorTextTransition}
            >
              <p className={styles.errorTitleStyle}>{errorCopy.title}</p>
              <p className={styles.errorSubStyle}>
                <span className={styles.errorDesktopCopyStyle}>{errorCopy.desktop}</span>
                <span className={styles.errorMobileCopyStyle}>{errorCopy.mobile}</span>
              </p>
            </motion.div>
          ) : recentMobile ? (
            <div className={styles.mobileRecentStyle}>
              <p className={styles.mobileRecentLabelStyle}>방금 출석</p>
              <p className={styles.mobileRecentValueStyle}>
                {recentMobile.student_name} {formatClock(recentMobile.checked_at)}
              </p>
            </div>
          ) : (
            <div className={styles.mobileRecentStyle} />
          )}

          <div className={styles.recentCardStyle}>
            <div className={styles.recentTitleRowStyle}>
              <p className={styles.recentTitleStyle}>방금 출석한 학생</p>
              <div className={styles.spacerStyle} />
              <div className={styles.countsRowStyle}>
                <span className={styles.countPresentStyle}>출석 {snapshot?.present_count ?? 0}</span>
                <span className={styles.countLateStyle}>지각 {snapshot?.late_count ?? 0}</span>
                <span className={styles.countUncheckedStyle}>
                  미확인 {snapshot?.unchecked_count ?? 0}
                </span>
              </div>
            </div>
            {(snapshot?.recent ?? []).map((row) => (
              <div key={`${row.student_name}-${row.checked_at}`} className={styles.recentRowStyle}>
                <p className={styles.recentNameStyle}>{row.student_name}</p>
                <div className={styles.spacerStyle} />
                <p className={styles.recentTimeStyle}>{formatClock(row.checked_at)}</p>
                <span
                  className={
                    row.status === 'LATE' ? styles.badgeLateStyle : styles.badgePresentStyle
                  }
                >
                  {row.status === 'LATE' ? '지각' : '출석'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.keypadCardStyle}>
          {KEYS.map((row) => (
            <div key={row.join('')} className={styles.keypadRowStyle}>
              {row.map((key) => (
                <KeyButton
                  key={key}
                  className={styles.keyStyle}
                  onClick={() => pressDigit(key)}
                  reduceMotion={reduceMotion}
                >
                  {key}
                </KeyButton>
              ))}
            </div>
          ))}
          <div className={styles.keypadRowStyle}>
            <KeyButton
              className={`${styles.keyStyle} ${styles.keyGhostStyle}`}
              onClick={pressClear}
              reduceMotion={reduceMotion}
            >
              전체 지우기
            </KeyButton>
            <KeyButton
              className={styles.keyStyle}
              onClick={() => pressDigit('0')}
              reduceMotion={reduceMotion}
            >
              0
            </KeyButton>
            <KeyButton
              className={`${styles.keyStyle} ${styles.keyGhostStyle}`}
              onClick={pressBack}
              ariaLabel="지우기"
              reduceMotion={reduceMotion}
            >
              <span className={styles.backspaceIconStyle}>
                <BackspaceIcon />
              </span>
              <span className={styles.backspaceMobileIconStyle}>
                <BackspaceMobileIcon />
              </span>
            </KeyButton>
          </div>
          <p className={styles.hintStyle}>번호가 바뀌었거나 기억나지 않으면 선생님께 말해 주세요.</p>
        </div>
      </div>

      {overlay.kind === 'pick' ? (
        <div className={styles.overlayStyle}>
          <div className={styles.pickModalStyle}>
            <div className={styles.pickTextWrapStyle}>
              <p className={styles.pickTitleStyle}>
                끝자리가 {overlay.last4}인 학생이 {overlay.candidates.length}명이에요
              </p>
              <p className={styles.pickSubStyle}>본인 이름을 눌러 주세요.</p>
            </div>
            <div className={styles.pickNamesStyle}>
              {overlay.candidates.map((candidate) => (
                <button
                  key={candidate.student_id}
                  type="button"
                  className={styles.pickNameBtnStyle}
                  onClick={() => void submit(overlay.last4, candidate.student_id)}
                >
                  {candidate.student_name}
                </button>
              ))}
            </div>
            <button type="button" className={styles.retryBtnStyle} onClick={pressClear}>
              다시 입력하기
            </button>
          </div>
        </div>
      ) : null}

      <AnimatePresence>
        {overlay.kind === 'success' ? (
          <motion.div
            className={`${styles.overlayStyle} ${styles.successOverlayStyle}`}
            initial={false}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 1 }}
          >
            <motion.div
              className={styles.successDimStyle}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, transition: successExitTransition }}
              transition={reduceMotion ? { duration: 0 } : successDimTransition}
            />
            <motion.div
              className={styles.successModalStyle}
              initial={reduceMotion ? false : successCardInitial}
              animate={successCardAnimate}
              exit={
                reduceMotion
                  ? undefined
                  : { ...successCardExit, transition: successExitTransition }
              }
              transition={reduceMotion ? { duration: 0 } : successCardTransition}
            >
              <AttendanceSuccessIcon />
              <div className={styles.successTextWrapStyle}>
                <p className={styles.successTitleStyle}>
                  {overlay.studentName} 학생, {overlay.status === 'LATE' ? '지각했어요' : '출석했어요'}
                </p>
                <p className={styles.successMetaStyle}>
                  {formatClock(overlay.checkedAt)} · {overlay.className}
                </p>
              </div>
              <p className={styles.successHintStyle}>3초 뒤 처음 화면으로 돌아가요</p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
