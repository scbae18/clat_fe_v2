'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import TabIndicator from '@/components/common/TabIndicator/TabIndicator'
import { tabBarMotion } from '@/components/common/TabIndicator/tabIndicator.css'
import { useTabIndicator } from '@/components/common/TabIndicator/useTabIndicator'
import { useTabPanelMotion } from '@/components/common/TabIndicator/useTabPanelMotion'
import Text from '@/components/common/Text'
import Button from '@/components/common/Button'
import Chip from '@/components/common/Chip'
import CloseIcon from '@/assets/icons/icon-close.svg'
import ChevronRightIcon from '@/assets/icons/icon-chevron-right.svg'
import CheckGlow from '@/assets/images/check-panel-glow.svg'
import ConfirmModal from '@/components/common/ConfirmModal'
import Modal from '@/components/common/Modal'
import LessonMessageOrderModal from '../LessonMessageOrderModal/LessonMessageOrderModal'
import ParentDashboardPreviewPanel from './ParentDashboardPreviewPanel'
import AlimtalkMessagePreview from './AlimtalkMessagePreview'
import useDisclosure from '@/hooks/useDisclosure'
import type { LessonItemDetail } from '@/services/lesson'
import type { LessonStudent } from '@/types/lessonStudent'
import { isAxiosError } from '@/lib/api/http'
import {
  lessonService,
  type LessonPreviewRow,
  type SendCheckIssue,
  type LessonSendChannel,
  type LessonSendSchedule,
  type ParentPreviewResult,
  type ParentPreviewStatusItem,
} from '@/services/lesson'
import { useQueryClient } from '@tanstack/react-query'
import { invalidateLessonLists } from '@/lib/queryKeys'
import { reportTutorialAction, setTutorialGate } from '@/features/tutorial/tutorialEvents'
import { useToastStore } from '@/stores/toastStore'
import { useUserStore } from '@/stores/userStore'
import { kakaoUnavailableToastMessage, pollBatchUntilSettled } from '@/services/alimtalk'
import { fillLessonAlimtalkFrameHeader } from '@/lib/lessonAlimtalkFrame'
import { formatParentMessageDate } from '@/lib/formatLessonDate'
import { useRegisterModal } from '@/components/common/Modal/useRegisterModal'
import { listParentPhones } from '@/lib/parentPhones'
import ScheduleDateField from './ScheduleDateField'
import ScheduleTimeField from './ScheduleTimeField'
import BroadcastSendConfirm, {
  type BroadcastRecipient,
} from '@/app/(main)/alimtalk/broadcast/_components/BroadcastSendConfirm/BroadcastSendConfirm'
import { useIsPhone } from '@/hooks/useIsPhone'
import ResponsiveConfirmModal from '@/components/mobile/ResponsiveConfirmModal'
import MobileAlimtalkSend from '../MobileAlimtalk/MobileAlimtalkSend'
import MobileSendConfirm from '../MobileAlimtalk/MobileSendConfirm'
import * as styles from './AlimtalkSendModal.css'

function maskPhone(phone: string): string {
  const d = phone.replace(/\D/g, '')
  if (d.length < 10) return phone || '\u2014'
  const tail = d.slice(-4)
  return `${d.slice(0, 3)}-****-${tail}`
}

function hasPhone(value: string | null | undefined) {
  return Boolean(value && String(value).replace(/\D/g, '').length >= 8)
}

function phoneOrDash(phone: string | null | undefined) {
  return hasPhone(phone) ? maskPhone(phone ?? '') : '-'
}

function parentPhoneText(row: LessonPreviewRow) {
  const phones = listParentPhones(row).filter((phone) => hasPhone(phone))
  if (phones.length === 0) return '-'
  return phones.map(maskPhone).join(' · ')
}

function resolveSendChannel(
  sendToParent: boolean,
  sendToStudent: boolean,
): LessonSendChannel | null {
  if (sendToParent && sendToStudent) return 'BOTH'
  if (sendToParent) return 'PARENT'
  if (sendToStudent) return 'STUDENT'
  return null
}

function isRowSelectable(
  row: LessonPreviewRow,
  sendToParent: boolean,
  sendToStudent: boolean,
) {
  if (row.locked) return false
  if (sendToParent && listParentPhones(row).some((phone) => hasPhone(phone))) return true
  if (sendToStudent && hasPhone(row.phone)) return true
  return false
}

const CHAR_LIMIT = 1000

function channelOver(
  row: LessonPreviewRow,
  sendToParent: boolean,
  sendToStudent: boolean,
) {
  const student =
    sendToStudent &&
    hasPhone(row.phone) &&
    typeof row.student_char_count === 'number' &&
    row.student_char_count > CHAR_LIMIT
  const parent =
    sendToParent &&
    listParentPhones(row).some((phone) => hasPhone(phone)) &&
    typeof row.parent_char_count === 'number' &&
    row.parent_char_count > CHAR_LIMIT
  return { student, parent }
}

function charOverIssues(
  previewRows: LessonPreviewRow[],
  selectedIds: Set<number>,
  sendToParent: boolean,
  sendToStudent: boolean,
): SendCheckIssue[] {
  const issues: SendCheckIssue[] = []
  for (const row of previewRows) {
    if (!selectedIds.has(row.student_id)) continue
    const hit = channelOver(row, sendToParent, sendToStudent)
    if (hit.student) {
      issues.push({
        code: 'CHAR_LIMIT',
        student_id: row.student_id,
        student_name: row.student_name,
        text: `${row.student_name} 학생의 글자수가 초과되었어요`,
      })
    }
    if (hit.parent) {
      issues.push({
        code: 'CHAR_LIMIT',
        student_id: row.student_id,
        student_name: row.student_name,
        text: `${row.student_name} 학부모의 글자수가 초과되었어요`,
      })
    }
  }
  return issues
}

function linesFromTooLongError(error: unknown): string[] | null {
  const body = (
    error as {
      response?: {
        data?: {
          error?: {
            code?: string
            students?: Array<{
              student_id?: number
              student_name?: string
              channel?: string
            }>
          }
        }
      }
    }
  ).response?.data?.error
  if (body?.code !== 'MESSAGE_TOO_LONG') return null
  const students = Array.isArray(body.students) ? body.students : []
  const grouped = new Map<number, { name: string; student: boolean; parent: boolean }>()
  students.forEach((row, index) => {
    const id = typeof row.student_id === 'number' ? row.student_id : index
    const cur = grouped.get(id) ?? { name: row.student_name || '학생', student: false, parent: false }
    if (row.channel === 'STUDENT') cur.student = true
    if (row.channel === 'PARENT') cur.parent = true
    if (row.student_name) cur.name = row.student_name
    grouped.set(id, cur)
  })
  return [...grouped.values()].flatMap((hit) => {
    const lines: string[] = []
    if (hit.student) lines.push(`${hit.name} 학생의 글자수가 초과되었어요`)
    if (hit.parent) lines.push(`${hit.name} 학부모의 글자수가 초과되었어요`)
    if (lines.length === 0) lines.push(`${hit.name}의 글자수가 초과되었어요`)
    return lines
  })
}

function sendRecipients(
  previewRows: LessonPreviewRow[],
  selectedIds: Set<number>,
  sendToParent: boolean,
  sendToStudent: boolean,
  className: string,
) {
  const students: BroadcastRecipient[] = []
  const parents: BroadcastRecipient[] = []
  for (const row of previewRows) {
    if (!selectedIds.has(row.student_id)) continue
    if (sendToStudent && hasPhone(row.phone)) {
      students.push({
        id: `${row.student_id}-student`,
        studentId: row.student_id,
        name: row.student_name,
        className,
        phone: row.phone,
      })
    }
    if (!sendToParent) continue
    listParentPhones(row)
      .filter((phone) => hasPhone(phone))
      .forEach((phone, index) => {
        parents.push({
          id: `${row.student_id}-parent-${index}`,
          studentId: row.student_id,
          name: row.student_name,
          className,
          phone,
        })
      })
  }
  return { students, parents }
}

function audienceHint(sendToParent: boolean, sendToStudent: boolean) {
  if (sendToParent && sendToStudent) return '체크한 학생의 학부모·학생 번호로 발송해요.'
  if (sendToParent) return '체크한 학생의 학부모 번호로 발송해요.'
  if (sendToStudent) return '체크한 학생의 학생 번호로 발송해요.'
  return '학부모 또는 학생 중 받을 대상을 골라 주세요.'
}

function aiChip(item?: Pick<ParentPreviewStatusItem, 'status' | 'stale'>) {
  if (!item) return { variant: 'inProgress' as const, label: '대기' }
  if (item.stale) return { variant: 'inProgress' as const, label: '다시 만들기' }
  if (item.status === 'ready') return { variant: 'done' as const, label: '완료' }
  if (item.status === 'failed') return { variant: 'ended' as const, label: '실패' }
  return { variant: 'inProgress' as const, label: '작성 중' }
}

function seoulWallClock(date: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const read = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? ''
  const hour = read('hour') === '24' ? '00' : read('hour')
  return { year: read('year'), month: read('month'), day: read('day'), hour, minute: read('minute') }
}

function seoulDatetimeLocal(date: Date): string {
  const clock = seoulWallClock(date)
  return `${clock.year}-${clock.month}-${clock.day}T${clock.hour}:${clock.minute}`
}

function formatScheduleLabel(iso: string): string {
  const clock = seoulWallClock(new Date(iso))
  return `${Number(clock.month)}월 ${Number(clock.day)}일 ${clock.hour}:${clock.minute}`
}

function apiErrorMessage(err: unknown): string | undefined {
  if (!isAxiosError(err)) return undefined
  return (err.response?.data as { error?: { message?: string } } | undefined)?.error?.message
}

interface AlimtalkSendModalProps {
  isOpen: boolean
  onClose: () => void
  lessonId: number
  lesson: {
    class_name: string
    academy_name?: string
    lesson_date: string
    items: LessonItemDetail[]
  }
  commonValues: Record<string, string>
  students: LessonStudent[]
  sendSchedule: LessonSendSchedule | null
  onSendScheduleChange: (patch: {
    send_schedule: LessonSendSchedule | null
    updated_at: string
    send_schedule_cancel_notice?: boolean
  }) => void
  onSaveMessageOrder: (
    items: Array<{
      source: 'template' | 'adhoc'
      id: number
      include_in_message?: boolean
      send_to_parent?: boolean
      send_to_student?: boolean
    }>,
  ) => Promise<void>
}

export default function AlimtalkSendModal({
  isOpen,
  onClose,
  lessonId,
  lesson,
  commonValues,
  students,
  sendSchedule,
  onSendScheduleChange,
  onSaveMessageOrder,
}: AlimtalkSendModalProps) {
  const isPhone = useIsPhone()
  const queryClient = useQueryClient()
  const addToast = useToastStore((s) => s.addToast)
  const teacherName = useUserStore((s) => s.user?.name) ?? '강사명'
  const messageOrderModal = useDisclosure()
  const [rows, setRows] = useState<LessonPreviewRow[]>([])
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [focusId, setFocusId] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendProgress, setSendProgress] = useState<{ sent: number; total: number } | null>(null)
  const [isClosing, setIsClosing] = useState(false)
  useRegisterModal(isOpen || isClosing)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [pickingTime, setPickingTime] = useState(false)
  const [timeValue, setTimeValue] = useState('')
  const [scheduling, setScheduling] = useState(false)
  const [cancelScheduleOpen, setCancelScheduleOpen] = useState(false)
  const [lengthOpen, setLengthOpen] = useState(false)
  const [lengthNames, setLengthNames] = useState<string[]>([])
  const [emptySendOpen, setEmptySendOpen] = useState(false)
  const [emptySendCount, setEmptySendCount] = useState(0)
  const [feedbackMode, setFeedbackMode] = useState<'AUTO' | 'ASSIST' | 'MANUAL'>('AUTO')
  const [sendChecks, setSendChecks] = useState<SendCheckIssue[]>([])
  const [checksOpen, setChecksOpen] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [sendToParent, setSendToParent] = useState(true)
  const [sendToStudent, setSendToStudent] = useState(true)
  const audienceTouched = useRef(false)
  const [previewTab, setPreviewTab] = useState<'message' | 'dashboard'>('message')
  const { barRef: previewTabRef, ready: previewTabReady } = useTabIndicator(previewTab)
  const { viewTab: viewPreview, panelMotionClass: previewMotionClass } = useTabPanelMotion(previewTab)
  const [aiStatusById, setAiStatusById] = useState<Record<number, ParentPreviewStatusItem>>({})
  const [trackedAiIds, setTrackedAiIds] = useState<Set<number>>(new Set())
  const [dashboardPreview, setDashboardPreview] = useState<ParentPreviewResult | null>(null)
  const [dashboardLoading, setDashboardLoading] = useState(false)
  const [regenerating, setRegenerating] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!isOpen) {
      audienceTouched.current = false
      return
    }
    let cancelled = false
    void lessonService.lastSendChannel().then((channel) => {
      if (cancelled || audienceTouched.current) return
      setSendToParent(channel !== 'STUDENT')
      setSendToStudent(channel !== 'PARENT')
    })
    return () => {
      cancelled = true
    }
  }, [isOpen])

  const loadPreview = useCallback(async () => {
    setLoading(true)
    try {
      const res = await lessonService.previewLesson(lessonId)
      const list = res.data ?? []
      setRows(list)
      const ids = new Set(list.filter((r) => !r.locked).map((r) => r.student_id))
      setSelected(ids)
      setFocusId(list[0]?.student_id ?? null)
    } catch {
      addToast({
        variant: 'error',
        message:
          '\uBBF8\uB9AC\uBCF4\uAE30\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC800\uC7A5 \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.',
      })
      setRows([])
      setSelected(new Set())
      setFocusId(null)
    } finally {
      setLoading(false)
    }
  }, [lessonId, addToast])

  useEffect(() => {
    setSelected((prev) => {
      const next = new Set<number>()
      for (const id of prev) {
        const row = rows.find((r) => r.student_id === id)
        if (row && isRowSelectable(row, sendToParent, sendToStudent)) next.add(id)
      }
      return next
    })
  }, [rows, sendToParent, sendToStudent])

  useEffect(() => {
    if (!isOpen) return
    setSendToParent(true)
    setSendToStudent(true)
    setPreviewTab('message')
    setAiStatusById({})
    setTrackedAiIds(new Set())
    setDashboardPreview(null)
    setFeedbackMode('AUTO')
    setEmptySendOpen(false)
    setChecksOpen(true)
    void loadPreview()
  }, [isOpen, loadPreview])

  useEffect(() => {
    if (!isOpen || rows.length === 0) return
    let cancelled = false
    void lessonService
      .getParentPreviewStatus(
        lessonId,
        rows.map((row) => row.student_id),
      )
      .then((res) => {
        if (!cancelled) setFeedbackMode(res.feedback_mode ?? 'AUTO')
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [isOpen, lessonId, rows])

  const trackedAiKey = Array.from(trackedAiIds).sort((a, b) => a - b).join(',')

  useEffect(() => {
    if (!isOpen || previewTab !== 'dashboard' || focusId == null) return

    setTrackedAiIds((prev) => {
      if (prev.has(focusId)) return prev
      const next = new Set(prev)
      next.add(focusId)
      return next
    })

    void lessonService.enqueueParentPreview(lessonId, [focusId]).catch(() => {
      addToast({
        variant: 'error',
        message: '학부모 피드백 미리보기를 시작하지 못했어요.',
      })
    })
  }, [isOpen, previewTab, focusId, lessonId, addToast])

  useEffect(() => {
    if (!isOpen || trackedAiIds.size === 0) return
    const ids = Array.from(trackedAiIds)
    let cancelled = false

    const tick = async () => {
      try {
        const res = await lessonService.getParentPreviewStatus(lessonId, ids)
        if (cancelled) return
        const next: Record<number, ParentPreviewStatusItem> = {}
        for (const item of res.items) next[item.student_id] = item
        setAiStatusById((prev) => ({ ...prev, ...next }))
      } catch {
        /* 폴링 실패는 다음 주기에 재시도 */
      }
    }

    void tick()
    const timer = window.setInterval(() => {
      void tick()
    }, 3000)
    return () => {
      cancelled = true
      window.clearInterval(timer)
    }
  }, [isOpen, lessonId, trackedAiKey, trackedAiIds.size])

  useEffect(() => {
    if (!isOpen || previewTab !== 'dashboard' || focusId == null) return
    let cancelled = false
    setDashboardLoading(true)
    lessonService
      .getParentPreview(lessonId, focusId)
      .then((res) => {
        if (!cancelled) setDashboardPreview(res)
      })
      .catch(() => {
        if (!cancelled) setDashboardPreview(null)
      })
      .finally(() => {
        if (!cancelled) setDashboardLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [
    isOpen,
    previewTab,
    focusId,
    lessonId,
    aiStatusById[focusId ?? -1]?.status,
    aiStatusById[focusId ?? -1]?.stale,
  ])

  useEffect(() => {
    const mode = dashboardPreview?.feedback_mode ?? feedbackMode
    const ready =
      isOpen &&
      previewTab === 'dashboard' &&
      !dashboardLoading &&
      dashboardPreview != null &&
      !(mode === 'AUTO' && dashboardPreview.ai_feedback_status === 'pending')
    setTutorialGate('feedback', ready)
  }, [isOpen, previewTab, dashboardLoading, dashboardPreview, feedbackMode])

  useEffect(() => () => setTutorialGate('feedback', false), [])

  const sendChannel = resolveSendChannel(sendToParent, sendToStudent)
  const charIssues = charOverIssues(rows, selected, sendToParent, sendToStudent)
  const alreadySent = sendChecks.find((issue) => issue.code === 'ALREADY_SENT')
  const visibleChecks = [
    ...charIssues,
    ...sendChecks.filter(
      (issue) =>
        issue.code !== 'ALREADY_SENT' &&
        (issue.student_id == null || selected.has(issue.student_id)),
    ),
  ]
  const recipients = sendRecipients(
    rows,
    selected,
    sendToParent,
    sendToStudent,
    lesson.class_name,
  )
  const messageCount = recipients.students.length + recipients.parents.length
  const sendCountLabel = `${selected.size}명 · ${messageCount}건`

  useEffect(() => {
    if (!isOpen || !sendChannel) {
      setSendChecks([])
      return
    }
    let cancelled = false
    const load = async () => {
      try {
        const result = await lessonService.getSendCheck(lessonId, sendChannel)
        if (!cancelled) {
          setSendChecks([...result.blockers, ...result.warnings, ...result.notices])
        }
      } catch {
        if (!cancelled) setSendChecks([])
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [isOpen, lessonId, sendChannel])

  useEffect(() => {
    if (!isPhone || !isClosing) return
    setIsClosing(false)
    onClose()
  }, [isPhone, isClosing, onClose])

  if (!mounted || (!isOpen && !isClosing)) return null

  const selectableRows = rows.filter((r) =>
    isRowSelectable(r, sendToParent, sendToStudent),
  )
  const allSelected =
    selectableRows.length > 0 &&
    selectableRows.every((r) => selected.has(r.student_id))

  const toggleAll = () => {
    if (allSelected) {
      setSelected(new Set())
      setFocusId(null)
    } else {
      setSelected(new Set(selectableRows.map((r) => r.student_id)))
      setFocusId(selectableRows[0]?.student_id ?? null)
    }
  }

  const toggleOne = (id: number) => {
    const row = rows.find((r) => r.student_id === id)
    if (!row || !isRowSelectable(row, sendToParent, sendToStudent)) return
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const focused = rows.find((r) => r.student_id === focusId)
  const headerVars = focused
    ? {
        academyName: lesson.academy_name?.trim() || '학원명',
        teacherName,
        studentName: focused.student_name,
      }
    : null
  const parentFrameHeader = headerVars
    ? fillLessonAlimtalkFrameHeader({
        ...headerVars,
        lessonDate: formatParentMessageDate(lesson.lesson_date),
      })
    : ''
  const studentFrameHeader = headerVars
    ? fillLessonAlimtalkFrameHeader({
        ...headerVars,
        lessonDate: formatParentMessageDate(lesson.lesson_date),
      })
    : ''

  const handleClose = () => {
    if (sending || scheduling) return
    setPickingTime(false)
    setIsClosing(true)
  }

  const openSchedulePicker = () => {
    setTimeValue(seoulDatetimeLocal(new Date()))
    setPickingTime(true)
  }

  const confirmSchedule = async () => {
    if (!sendChannel || selected.size === 0 || !timeValue) return
    if (timeValue < seoulDatetimeLocal(new Date())) {
      addToast({ variant: 'error', message: '지난 시각에는 예약할 수 없어요.' })
      return
    }
    setScheduling(true)
    try {
      const saved = await lessonService.createSendSchedule(
        lessonId,
        [...selected],
        sendChannel,
        `${timeValue}:00+09:00`,
      )
      onSendScheduleChange({
        send_schedule: saved.send_schedule,
        updated_at: saved.updated_at,
        send_schedule_cancel_notice: false,
      })
      invalidateLessonLists(queryClient)
      setPickingTime(false)
      addToast({
        variant: 'success',
        message: `${formatScheduleLabel(saved.send_schedule.scheduled_at)}에 예약했어요.`,
      })
    } catch (err) {
      addToast({
        variant: 'error',
        message: apiErrorMessage(err) ?? '문자 예약에 실패했어요.',
      })
    } finally {
      setScheduling(false)
    }
  }

  const confirmCancelSchedule = async () => {
    setCancelScheduleOpen(false)
    setScheduling(true)
    try {
      const saved = await lessonService.cancelSendSchedule(lessonId)
      onSendScheduleChange({
        send_schedule: null,
        updated_at: saved.updated_at,
      })
      invalidateLessonLists(queryClient)
      addToast({ variant: 'success', message: '예약을 취소했어요.' })
    } catch (err) {
      addToast({
        variant: 'error',
        message: apiErrorMessage(err) ?? '예약 취소에 실패했어요.',
      })
    } finally {
      setScheduling(false)
    }
  }

  const handleAnimationEnd = () => {
    if (isClosing) {
      setIsClosing(false)
      onClose()
    }
  }

  const requestSend = async () => {
    if (!sendChannel) {
      addToast({
        variant: 'warning',
        message: '학부모 또는 학생 중 받을 대상을 골라 주세요.',
      })
      return
    }
    if (selected.size === 0) {
      addToast({
        variant: 'warning',
        message:
          '\uBCF4\uB0BC \uD559\uC0DD\uC744 \uD55C \uBA85 \uC774\uC0C1 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.',
      })
      return
    }
    if (charIssues.length > 0) {
      setLengthNames(charIssues.map((issue) => issue.text))
      setLengthOpen(true)
      return
    }
    const ids = Array.from(selected)
    try {
      const status = await lessonService.getParentPreviewStatus(lessonId, ids)
      const mode = status.feedback_mode ?? 'AUTO'
      setFeedbackMode(mode)
    } catch {
      addToast({
        variant: 'error',
        message: '피드백 작성 여부를 확인하지 못했어요.',
      })
      return
    }
    setConfirmOpen(true)
  }

  const handleRegenerate = async () => {
    if (focusId == null) return
    setRegenerating(true)
    try {
      setTrackedAiIds((prev) => {
        if (prev.has(focusId)) return prev
        const next = new Set(prev)
        next.add(focusId)
        return next
      })
      await lessonService.enqueueParentPreview(lessonId, [focusId], true)
      setAiStatusById((prev) => ({
        ...prev,
        [focusId]: {
          student_id: focusId,
          status: 'pending',
          stale: false,
        },
      }))
    } catch {
      addToast({
        variant: 'error',
        message: '피드백을 다시 만들지 못했어요.',
      })
    } finally {
      setRegenerating(false)
    }
  }

  const handleSend = async () => {
    setConfirmOpen(false)
    setEmptySendOpen(false)
    const ids = Array.from(selected)
    if (ids.length === 0 || !sendChannel) return
    setSending(true)
    setSendProgress(null)
    try {
      const queued = await lessonService.sendLesson(lessonId, ids, sendChannel)
      const mode = queued.delivery_mode === 'mock' ? '모의 전송' : '실제 발송'
      const result =
        queued.status === 'done'
          ? { success_count: 0, fail_count: 0, total_count: queued.total_count }
          : await pollBatchUntilSettled(queued.batch_id, (sent, total) => {
              setSendProgress({ sent, total })
            })
      addToast({
        variant: 'success',
        message: `보냈어요. (${mode} · 성공 ${result.success_count}건 / 실패 ${result.fail_count}건)`,
      })
      if (result.success_count > 0) {
        invalidateLessonLists(queryClient)
      }
      if (result.fail_count === 0 && (result.success_count > 0 || result.total_count > 0)) {
        reportTutorialAction('alimtalk-send')
      }
      const kakaoNotice = kakaoUnavailableToastMessage(result)
      if (kakaoNotice) {
        addToast({ variant: 'warning', message: kakaoNotice, duration: 8000 })
      }
      setIsClosing(true)
    } catch (err) {
      const tooLong = linesFromTooLongError(err)
      if (tooLong) {
        setLengthNames(tooLong)
        setLengthOpen(true)
        return
      }
      const apiMessage = isAxiosError(err)
        ? (err.response?.data as { error?: { message?: string } } | undefined)?.error
            ?.message
        : undefined
      const isTimeout =
        (err instanceof Error && err.message === 'BATCH_POLL_TIMEOUT') ||
        (isAxiosError(err) && (err.code === 'ECONNABORTED' || err.message.includes('timeout')))
      addToast({
        variant: 'error',
        message:
          apiMessage ??
          (isTimeout
            ? '알림톡 발송이 시간 초과되었어요. 잠시 후 발송 내역에서 결과를 확인해 주세요.'
            : '알림톡 발송에 실패했어요.'),
      })
    } finally {
      setSending(false)
      setSendProgress(null)
    }
  }

  if (isPhone) {
    const now = seoulDatetimeLocal(new Date())
    const cannotSend = selected.size === 0 || !sendChannel
    return createPortal(
      <>
        <MobileAlimtalkSend
          lessonId={lessonId}
          rows={rows}
          loading={loading}
          selected={selected}
          focused={focused}
          onFocus={setFocusId}
          onPreviewTab={setPreviewTab}
          selectable={(row) => isRowSelectable(row, sendToParent, sendToStudent)}
          studentPhone={(row) => phoneOrDash(row.phone)}
          parentPhone={parentPhoneText}
          allSelected={allSelected}
          canSelectAll={!loading && selectableRows.length > 0}
          onToggleAll={toggleAll}
          onToggle={toggleOne}
          toParent={sendToParent}
          toStudent={sendToStudent}
          onToggleParent={() => {
            audienceTouched.current = true
            setSendToParent((value) => !value)
          }}
          onToggleStudent={() => {
            audienceTouched.current = true
            setSendToStudent((value) => !value)
          }}
          parentCount={recipients.parents.length}
          studentCount={recipients.students.length}
          frameHeader={parentFrameHeader}
          checks={visibleChecks}
          resendNotice={
            alreadySent ? alreadySent.text || '이미 보낸 수업이에요. 다시 보내면 통수가 또 들어요.' : null
          }
          onSettings={messageOrderModal.open}
          aiStatus={aiStatusById}
          tracked={trackedAiIds}
          preview={dashboardPreview}
          previewLoading={dashboardLoading || previewTab !== 'dashboard'}
          regenerating={regenerating}
          onRegenerate={() => void handleRegenerate()}
          onSaved={(saved) => {
            setDashboardPreview(saved)
            if (saved.ai_feedback_status !== 'pending' || !focused) return
            const id = focused.student_id
            setTrackedAiIds((prev) => (prev.has(id) ? prev : new Set(prev).add(id)))
            setAiStatusById((prev) => ({
              ...prev,
              [id]: { student_id: id, status: 'pending', stale: false },
            }))
          }}
          scheduleLabel={sendSchedule ? formatScheduleLabel(sendSchedule.scheduled_at) : null}
          scheduleDisabled={sending || loading || scheduling || (!sendSchedule && cannotSend)}
          onSchedule={() => (sendSchedule ? setCancelScheduleOpen(true) : openSchedulePicker())}
          picker={
            pickingTime && !sendSchedule
              ? {
                  value: timeValue,
                  now,
                  busy: scheduling,
                  disabled: scheduling || !timeValue || timeValue < now || cannotSend,
                  onDate: (date) => {
                    const time = timeValue.slice(11, 16)
                    const nextTime =
                      date === now.slice(0, 10) && time < now.slice(11, 16) ? now.slice(11, 16) : time
                    setTimeValue(`${date}T${nextTime}`)
                  },
                  onTime: (time) => {
                    const next = `${timeValue.slice(0, 10)}T${time}`
                    if (next >= now) setTimeValue(next)
                  },
                  onConfirm: () => void confirmSchedule(),
                  onClose: () => {
                    if (!scheduling) setPickingTime(false)
                  },
                }
              : null
          }
          sendDisabled={sending || loading || cannotSend}
          onSend={() => void requestSend()}
          sending={sending}
          sendProgress={sendProgress}
          onClose={handleClose}
          lengthErrors={lengthOpen ? lengthNames : null}
          onCloseLength={() => setLengthOpen(false)}
        />
        {confirmOpen ? (
          <MobileSendConfirm
            count={selected.size}
            caution={
              visibleChecks.length > 0
                ? `확인하지 않은 내용 ${visibleChecks.length}건이 있어요.`
                : undefined
            }
            students={recipients.students}
            parents={recipients.parents}
            onClose={() => setConfirmOpen(false)}
            onConfirm={() => void handleSend()}
          />
        ) : null}
        <ResponsiveConfirmModal
          isOpen={cancelScheduleOpen}
          onClose={() => setCancelScheduleOpen(false)}
          onConfirm={() => void confirmCancelSchedule()}
          title="예약을 취소할까요?"
          descriptions={['예약 알림톡이 발송되지 않습니다. 다시 예약할 수 있어요.']}
          confirmLabel="예약 취소"
          cancelLabel="닫기"
          confirmVariant="danger"
        />
        <LessonMessageOrderModal
          isOpen={messageOrderModal.isOpen}
          onClose={messageOrderModal.close}
          lesson={lesson}
          commonValues={commonValues}
          students={students}
          onSave={async (items) => {
            await onSaveMessageOrder(items)
            await loadPreview()
          }}
        />
      </>,
      document.body,
    )
  }

  return createPortal(
    <div className={styles.backdrop} onClick={handleClose}>
      <div
        className={`${styles.drawerShell}${isClosing ? ` ${styles.drawerClosing}` : ''}`}
        onClick={(e) => e.stopPropagation()}
        onAnimationEnd={handleAnimationEnd}
      >
        {visibleChecks.length > 0 ? (
          <aside
            className={`${styles.checkDock}${checksOpen ? '' : ` ${styles.checkDockCollapsed}`}`}
            aria-label="보내기 전 확인"
          >
            <CheckGlow width={821} height={821} className={styles.checkGlow} aria-hidden />
            <button
              type="button"
              className={styles.checkToggle}
              aria-expanded={checksOpen}
              onClick={() => setChecksOpen((open) => !open)}
            >
              <ChevronRightIcon
                width={24}
                height={24}
                className={checksOpen ? undefined : styles.checkChevronCollapsed}
              />
              {`미확인 항목 ${visibleChecks.length}개`}
            </button>
            {checksOpen ? (
              <ul className={styles.checkList}>
                {visibleChecks.map((issue) => (
                  <li key={`${issue.code}-${issue.student_id ?? 'all'}-${issue.text}`}>
                    <button
                      type="button"
                      className={styles.checkItem}
                      onClick={() => {
                        if (issue.student_id != null) setFocusId(issue.student_id)
                      }}
                    >
                      {issue.text}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </aside>
        ) : null}
        <div className={styles.drawer}>
        <div className={styles.header}>
          <Text variant="headingMd" as="h2">
            {'\uC54C\uB9BC\uD1A1 \uBCF4\uB0B4\uAE30'}
          </Text>
          <div className={styles.headerActions}>
            <button
              type="button"
              onClick={handleClose}
              className={styles.closeButton}
              aria-label={'\uB2EB\uAE30'}
              disabled={sending}
            >
              <CloseIcon width={24} height={24} />
            </button>
          </div>
        </div>

        <div className={styles.body}>
          <div className={styles.leftCol}>
            <div className={styles.audienceBlock}>
              <div className={styles.audienceTitle}>
                <Text variant="headingMd">수신 대상</Text>
                <Text variant="bodyMd" color="gray500">
                  {audienceHint(sendToParent, sendToStudent)}
                </Text>
              </div>
              <div className={styles.channelRow} role="group" aria-label="수신 대상">
                <button
                  type="button"
                  className={`${styles.channelCheck}${sendToParent ? ` ${styles.channelCheckActive}` : ''}`}
                  aria-pressed={sendToParent}
                  onClick={() => {
                    audienceTouched.current = true
                    setSendToParent((value) => !value)
                  }}
                  disabled={sending}
                >
                  <Text variant="bodyMd" color={sendToParent ? 'primary500' : 'gray300'}>
                    학부모
                  </Text>
                </button>
                <button
                  type="button"
                  className={`${styles.channelCheck}${sendToStudent ? ` ${styles.channelCheckActive}` : ''}`}
                  aria-pressed={sendToStudent}
                  onClick={() => {
                    audienceTouched.current = true
                    setSendToStudent((value) => !value)
                  }}
                  disabled={sending}
                >
                  <Text variant="bodyMd" color={sendToStudent ? 'primary500' : 'gray300'}>
                    학생
                  </Text>
                </button>
              </div>
            </div>
            <div className={styles.studentSection}>
            <div className={styles.listHead}>
              <Text variant="headingMd">학생 목록</Text>
              <label className={styles.selectAll}>
                <input
                  type="checkbox"
                  className={styles.checkInput}
                  checked={allSelected}
                  onChange={toggleAll}
                  disabled={loading || selectableRows.length === 0}
                />
                <span className={styles.checkBox} aria-hidden>
                  <span className={styles.checkMark} />
                </span>
                <Text variant="bodyMd" color="gray300">
                  전체 선택
                </Text>
              </label>
            </div>
            <div className={styles.studentList}>
              {loading && (
                <div className={styles.listMessage}>
                  <Text variant="bodyMd" color="gray500">
                    {'\uBD88\uB7EC\uC624\uB294 \uC911\u2026'}
                  </Text>
                </div>
              )}
              {!loading && rows.length === 0 && (
                <div className={styles.listMessage}>
                  <Text variant="bodyMd" color="gray500">
                    {
                      '\uBBF8\uB9AC\uBCF4\uAE30\uD560 \uD559\uC0DD\uC774 \uC5C6\uC5B4\uC694. \uC218\uC5C5\uC744 \uC800\uC7A5\uD588\uB294\uC9C0 \uD655\uC778\uD574 \uC8FC\uC138\uC694.'
                    }
                  </Text>
                </div>
              )}
              {!loading &&
                rows.map((r) => {
                  const selectable = isRowSelectable(r, sendToParent, sendToStudent)
                  const checked = selected.has(r.student_id)
                  const isFocus = focusId === r.student_id
                  return (
                    <div
                      key={r.student_id}
                      role="button"
                      tabIndex={0}
                      className={`${styles.studentRow}${isFocus ? ` ${styles.studentRowFocused}` : ''}${
                        selectable ? '' : ` ${styles.studentRowDisabled}`
                      }`}
                      onClick={() => setFocusId(r.student_id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setFocusId(r.student_id)
                        }
                      }}
                    >
                      <label className={styles.checkSlot} onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          className={styles.checkInput}
                          checked={checked}
                          disabled={!selectable}
                          onChange={() => toggleOne(r.student_id)}
                          aria-label={`${r.student_name} 발송`}
                        />
                        <span className={styles.checkBox} aria-hidden>
                          <span className={styles.checkMark} />
                        </span>
                      </label>
                      <div className={styles.studentMeta}>
                        <div className={styles.studentNameRow} title={r.student_name}>
                          <Text variant="titleMd" className={styles.studentName}>
                            {r.student_name}
                          </Text>
                          {trackedAiIds.has(r.student_id) ? (
                            <Chip {...aiChip(aiStatusById[r.student_id])} />
                          ) : null}
                        </div>
                        <div className={styles.phoneBlock}>
                          <div className={styles.phoneLine}>
                            <Text variant="labelSm" color="gray500">
                              학생
                            </Text>
                            <Text variant="labelSm" color="gray500" className={styles.phoneValue}>
                              {phoneOrDash(r.phone)}
                            </Text>
                          </div>
                          <div className={styles.phoneLine}>
                            <Text variant="labelSm" color="gray500">
                              학부모
                            </Text>
                            <Text variant="labelSm" color="gray500" className={styles.phoneValue}>
                              {parentPhoneText(r)}
                            </Text>
                          </div>
                        </div>
                        {r.locked ? (
                          <Text as="p" variant="labelSm" color="gray500">
                            잠긴 학생은 보낼 수 없어요.
                          </Text>
                        ) : null}
                      </div>
                    </div>
                  )
                })}
            </div>
            </div>
          </div>

          <div className={styles.rightCol}>
            <div className={`${styles.tabRow} ${tabBarMotion}`} ref={previewTabRef}>
              <div className={styles.tabList} role="tablist" aria-label="미리보기">
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewTab === 'message'}
                  data-tab-active={previewTab === 'message' ? 'true' : 'false'}
                  className={`${styles.tabButton}${previewTab === 'message' ? ` ${styles.tabButtonActive}` : ''}`}
                  onClick={() => setPreviewTab('message')}
                  data-tour="alimtalk-message-tab"
                >
                  <Text variant="headingMd" color={previewTab === 'message' ? 'primary500' : 'gray500'}>
                    문자 미리보기
                  </Text>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewTab === 'dashboard'}
                  data-tab-active={previewTab === 'dashboard' ? 'true' : 'false'}
                  className={`${styles.tabButton}${previewTab === 'dashboard' ? ` ${styles.tabButtonActive}` : ''}`}
                  onClick={() => setPreviewTab('dashboard')}
                  data-tour="alimtalk-dashboard-tab"
                >
                  <Text variant="headingMd" color={previewTab === 'dashboard' ? 'primary500' : 'gray500'}>
                    대시보드 미리보기
                  </Text>
                </button>
                <TabIndicator ready={previewTabReady} className={styles.previewTabIndicator} />
              </div>
              <Button
                variant="secondary"
                size="sm"
                className={styles.tabSettings}
                onClick={messageOrderModal.open}
                disabled={sending}
              >
                문자 설정
              </Button>
            </div>
            <div className={styles.previewSlot}>
              <div className={previewMotionClass || undefined}>
              {viewPreview === 'dashboard' ? (
                <div className={styles.previewSizer} aria-hidden>
                  <AlimtalkMessagePreview
                    focused={focused}
                    frameHeader={parentFrameHeader}
                    studentFrameHeader={studentFrameHeader}
                    sendToParent={sendToParent}
                    sendToStudent={sendToStudent}
                  />
                </div>
              ) : null}
              {viewPreview === 'dashboard' ? (
                focused ? (
                  <ParentDashboardPreviewPanel
                    lessonId={lessonId}
                    studentId={focused.student_id}
                    preview={dashboardPreview}
                    loading={dashboardLoading}
                    regenerating={regenerating}
                    onRegenerate={() => void handleRegenerate()}
                    onSaved={(saved) => {
                      setDashboardPreview(saved)
                      if (saved.ai_feedback_status !== 'pending') return
                      setTrackedAiIds((prev) => {
                        if (prev.has(focused.student_id)) return prev
                        const next = new Set(prev)
                        next.add(focused.student_id)
                        return next
                      })
                      setAiStatusById((prev) => ({
                        ...prev,
                        [focused.student_id]: {
                          student_id: focused.student_id,
                          status: 'pending',
                          stale: false,
                        },
                      }))
                    }}
                  />
                ) : (
                  <Text variant="bodyMd" color="gray500">
                    왼쪽에서 학생을 선택하면 학부모가 볼 화면이 나와요.
                  </Text>
                )
              ) : (
                <AlimtalkMessagePreview
                  focused={focused}
                  frameHeader={parentFrameHeader}
                  studentFrameHeader={studentFrameHeader}
                  sendToParent={sendToParent}
                  sendToStudent={sendToStudent}
                />
              )}
              </div>
            </div>
          </div>
        </div>

        {pickingTime && !sendSchedule && (
          <div className={styles.schedulePick}>
            <Text variant="bodyMd" color="gray500">
              한국 시간
            </Text>
            <ScheduleDateField
              value={timeValue.slice(0, 10)}
              minDate={seoulDatetimeLocal(new Date()).slice(0, 10)}
              onChange={(date) => {
                const now = seoulDatetimeLocal(new Date())
                const time = timeValue.slice(11, 16)
                const nextTime = date === now.slice(0, 10) && time < now.slice(11, 16) ? now.slice(11, 16) : time
                setTimeValue(`${date}T${nextTime}`)
              }}
            />
            <ScheduleTimeField
              value={timeValue.slice(11, 16)}
              nowTime={seoulDatetimeLocal(new Date()).slice(11, 16)}
              minTime={
                timeValue.slice(0, 10) === seoulDatetimeLocal(new Date()).slice(0, 10)
                  ? seoulDatetimeLocal(new Date()).slice(11, 16)
                  : undefined
              }
              onChange={(time) => {
                const now = seoulDatetimeLocal(new Date())
                const next = `${timeValue.slice(0, 10)}T${time}`
                if (next < now) return
                setTimeValue(next)
              }}
            />
            <Button
              variant="outlined"
              size="md"
              onClick={() => void confirmSchedule()}
              disabled={
                scheduling ||
                !timeValue ||
                timeValue < seoulDatetimeLocal(new Date()) ||
                selected.size === 0 ||
                !sendChannel
              }
            >
              {scheduling ? '예약하는 중…' : '이 시각에 예약'}
            </Button>
          </div>
        )}

        <div className={styles.footer}>
          {alreadySent ? (
            <p className={styles.resendNotice}>
              {alreadySent.text || '이미 보낸 수업이에요. 다시 보내면 통수가 또 들어요.'}
            </p>
          ) : null}
          <Button variant="ghost" size="l" onClick={handleClose} disabled={sending || scheduling}>
            {'\uCDE8\uC18C'}
          </Button>
          <button
            type="button"
            className={styles.scheduleButton}
            onClick={() => {
              if (sendSchedule) {
                setCancelScheduleOpen(true)
                return
              }
              if (pickingTime) {
                setPickingTime(false)
                return
              }
              openSchedulePicker()
            }}
            disabled={
              sending ||
              loading ||
              scheduling ||
              (!sendSchedule && (selected.size === 0 || !sendChannel))
            }
          >
            {sendSchedule ? `${formatScheduleLabel(sendSchedule.scheduled_at)} 예약 취소` : '문자 예약'}
          </button>
          <Button
            variant="primary"
            size="l"
            onClick={() => void requestSend()}
            disabled={sending || loading || selected.size === 0 || !sendChannel}
            data-tour="alimtalk-send-open"
          >
            {sending
              ? '보내는 중…'
              : alreadySent
                ? `${sendCountLabel} 다시 보내기`
                : `${sendCountLabel} 보내기`}
          </Button>
        </div>

        {sending && (
          <div className={styles.sendingOverlay} role="status" aria-live="polite">
            <div className={styles.sendingModal}>
              <Text variant="titleMd">
                {sendProgress
                  ? `보내는 중 ${sendProgress.sent}/${sendProgress.total}`
                  : '보내는 중…'}
              </Text>
              <div className={styles.loadingDots} aria-hidden>
                <span className={styles.loadingDot} />
                <span className={`${styles.loadingDot} ${styles.loadingDotDelay1}`} />
                <span className={`${styles.loadingDot} ${styles.loadingDotDelay2}`} />
              </div>
              <Text variant="bodyMd" color="gray500">
                {'\uC54C\uB9BC\uD1A1\uC744 \uBC1C\uC1A1\uD558\uACE0 \uC788\uC5B4\uC694. \uC7A0\uC2DC\uB9CC \uAE30\uB2E4\uB824 \uC8FC\uC138\uC694.'}
              </Text>
            </div>
          </div>
        )}
      </div>

      <BroadcastSendConfirm
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => void handleSend()}
        caution={
          visibleChecks.length > 0
            ? `확인하지 않은 내용 ${visibleChecks.length}건이 있어요.`
            : undefined
        }
        confirmTour="alimtalk-send"
        students={recipients.students}
        parents={recipients.parents}
      />

      <Modal isOpen={lengthOpen} onClose={() => setLengthOpen(false)} size="sm">
        <div className={styles.lengthBody}>
          <Text variant="headingMd" as="h2" className={styles.lengthTitle}>
            글자수가 초과되었어요
          </Text>
          {lengthNames.map((name, index) => (
            <Text key={`${name}-${index}`} variant="bodyLg" color="gray500">
              {name}
            </Text>
          ))}
        </div>
        <Button variant="primary" size="md" fullWidth onClick={() => setLengthOpen(false)}>
          확인
        </Button>
      </Modal>

      <ConfirmModal
        isOpen={cancelScheduleOpen}
        onClose={() => setCancelScheduleOpen(false)}
        onConfirm={() => void confirmCancelSchedule()}
        title="예약을 취소할까요?"
        descriptions={['예약 알림톡이 발송되지 않습니다. 다시 예약할 수 있어요.']}
        confirmLabel="예약 취소"
        cancelLabel="닫기"
        confirmVariant="danger"
      />

      <ConfirmModal
        isOpen={emptySendOpen}
        onClose={() => setEmptySendOpen(false)}
        onConfirm={() => void handleSend()}
        title="아직 작성 안 된 학생이 있어요"
        descriptions={[
          `${emptySendCount}명은 피드백을 적지 않았어요.`,
          '그 학생은 피드백 란이 비어 있는 채로 보내요.',
        ]}
        confirmLabel="무시하고 발송"
        cancelLabel="취소"
        confirmVariant="danger"
        confirmTour="alimtalk-send"
      />

      <LessonMessageOrderModal
        isOpen={messageOrderModal.isOpen}
        onClose={messageOrderModal.close}
        lesson={lesson}
        commonValues={commonValues}
        students={students}
        onSave={async (items) => {
          await onSaveMessageOrder(items)
          await loadPreview()
        }}
      />
      </div>
    </div>,
    document.body,
  )
}
