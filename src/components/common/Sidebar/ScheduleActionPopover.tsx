'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useRouter } from 'next/navigation'
import ConfirmModal from '@/components/common/ConfirmModal'
import { apiErrorMessage } from '@/lib/api/http'
import { invalidateLessonLists, queryKeys } from '@/lib/queryKeys'
import { lessonService } from '@/services/lesson'
import { alimtalkService, type BroadcastChannel, type BroadcastScheduleStudent } from '@/services/alimtalk'
import { useToastStore } from '@/stores/toastStore'
import { useQueryClient } from '@tanstack/react-query'
import ScheduleCalendarIcon from '@/assets/icons/icon-schedule-calendar.svg'
import ScheduleChevronLinkIcon from '@/assets/icons/icon-schedule-chevron-link.svg'
import CloseIcon from '@/assets/icons/plan/icon-x-close.svg'
import {
  scheduleActionButtons,
  scheduleActionCalendar,
  scheduleActionCaret,
  scheduleActionClass,
  scheduleActionDate,
  scheduleActionPicker,
  scheduleActionSubject,
  scheduleActionField,
  scheduleActionHeader,
  scheduleActionHint,
  scheduleActionInput,
  scheduleActionInputText,
  scheduleActionInputWrap,
  scheduleActionLabel,
  scheduleActionLink,
  scheduleActionMeta,
  scheduleActionPopover,
  scheduleActionSpacer,
  scheduleActionStack,
  scheduleActionSub,
  scheduleActionTitle,
  scheduleActionTitleBlock,
  scheduleCancelButton,
  scheduleCloseButton,
  scheduleSaveButton,
  scheduleSendButton,
  schedulePreview,
  schedulePreviewBody,
  schedulePreviewChannel,
  schedulePreviewChannelOn,
  schedulePreviewChannels,
  schedulePreviewNames,
  schedulePreviewPeople,
} from './Sidebar.css'

export interface ScheduleActionTarget {
  key: string
  scheduled_at: string
  title: string
  subtitle: string
  student_count: number
  kind: 'lesson' | 'broadcast'
  lesson_record_id?: number
  lesson_date?: string
  template_name?: string
  schedule_id?: number
  body?: string
  channel?: BroadcastChannel
  students?: BroadcastScheduleStudent[]
}

function seoulDatetimeLocal(date: Date): string {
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
  return `${read('year')}-${read('month')}-${read('day')}T${hour}:${read('minute')}`
}

function formatScheduleInput(value: string): string {
  const [date, time] = value.split('T')
  if (!date || !time) return value
  const [year, month, day] = date.split('-').map(Number)
  const [hour, minute] = time.split(':').map(Number)
  if (![year, month, day, hour, minute].every((part) => Number.isFinite(part))) return value
  const weekday = ['일', '월', '화', '수', '목', '금', '토'][new Date(year, month - 1, day).getDay()]
  const period = hour < 12 ? '오전' : '오후'
  const hour12 = hour % 12 === 0 ? 12 : hour % 12
  return `${year}. ${month}. ${day} (${weekday}) ${period} ${hour12}:${String(minute).padStart(2, '0')}`
}

function clockLabel(iso: string): string {
  const value = seoulDatetimeLocal(new Date(iso))
  const [, month, dayAndTime] = value.split('-')
  const [day, time] = dayAndTime.split('T')
  return `${Number(month)}월 ${Number(day)}일 ${time}`
}

type Props = {
  target: ScheduleActionTarget | null
  anchorEl: HTMLElement | null
  onClose: () => void
  onTimeSaved: (scheduledAt: string) => void
}

export default function ScheduleActionPopover({ target, anchorEl, onClose, onTimeSaved }: Props) {
  const panelRef = useRef<HTMLDivElement>(null)
  const confirmLockRef = useRef(false)
  const [mounted, setMounted] = useState(false)
  const setConfirmLock = useCallback((locked: boolean) => {
    confirmLockRef.current = locked
  }, [])

  useEffect(() => {
    setMounted(true)
  }, [])

  useLayoutEffect(() => {
    const panel = panelRef.current
    if (!panel || !anchorEl || !target) return

    function place() {
      if (!panel || !anchorEl) return
      const rect = anchorEl.getBoundingClientRect()
      const height = panel.offsetHeight
      const width = panel.offsetWidth
      const aside = anchorEl.closest('aside')
      const host = aside ? aside.getBoundingClientRect() : rect
      const gap = 12
      let top = rect.top
      if (top + height > window.innerHeight - 8) {
        top = Math.max(8, window.innerHeight - height - 8)
      }
      let left = host.right + gap
      let caret: 'left' | 'right' = 'left'
      if (left + width > window.innerWidth - 8) {
        left = Math.max(8, host.left - gap - width)
        caret = 'right'
      }
      const caretY = Math.min(Math.max(rect.top + rect.height / 2 - top, 28), Math.max(28, height - 28))
      panel.dataset.caret = caret
      panel.style.setProperty('--schedule-popover-x', `${left}px`)
      panel.style.setProperty('--schedule-popover-y', `${top}px`)
      panel.style.setProperty('--schedule-caret-y', `${caretY}px`)
    }

    place()
    const observer = new ResizeObserver(() => place())
    observer.observe(panel)
    window.addEventListener('scroll', place, true)
    window.addEventListener('resize', place)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', place, true)
      window.removeEventListener('resize', place)
    }
  }, [anchorEl, target])

  useEffect(() => {
    if (!target) return
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape' || confirmLockRef.current) return
      onClose()
    }
    function onPointerDown(event: MouseEvent) {
      if (confirmLockRef.current) return
      const node = event.target
      if (!(node instanceof Node)) return
      if (panelRef.current?.contains(node)) return
      if (anchorEl?.contains(node)) return
      if (node instanceof Element && node.closest('[data-schedule-layer]')) return
      onClose()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [anchorEl, onClose, target])

  if (!mounted || !target || !anchorEl) return null

  return createPortal(
    <div
      ref={panelRef}
      className={scheduleActionPopover}
      role="dialog"
      data-schedule-layer=""
      data-caret="left"
      aria-label="알림톡 발송 예약"
    >
      <span className={scheduleActionCaret} aria-hidden="true" />
      <ScheduleActionForm
        key={target.key}
        target={target}
        onClose={onClose}
        onTimeSaved={onTimeSaved}
        onConfirmLock={setConfirmLock}
      />
    </div>,
    document.body,
  )
}

function recipientNames(target: ScheduleActionTarget): string[] {
  return (target.students ?? [])
    .map((student) => student.student_name.trim())
    .filter((name) => name !== '')
}

function ScheduleContent({ target }: { target: ScheduleActionTarget }) {
  const body = target.body?.trim() ?? ''
  const names = recipientNames(target)
  const studentOn = target.channel === 'STUDENT' || target.channel === 'BOTH'
  const parentOn = target.channel === 'PARENT' || target.channel === 'BOTH'
  return (
    <>
      <div className={schedulePreview}>
        <p className={schedulePreviewBody}>{body || '안내사항이 없습니다.'}</p>
      </div>
      {names.length > 0 && target.channel ? (
        <div className={schedulePreviewPeople}>
          <p className={schedulePreviewNames}>{names.join(', ')}</p>
          <div className={schedulePreviewChannels} role="group" aria-label="수신 대상">
            <span className={[schedulePreviewChannel, studentOn ? schedulePreviewChannelOn : ''].filter(Boolean).join(' ')}>
              학생
            </span>
            <span className={[schedulePreviewChannel, parentOn ? schedulePreviewChannelOn : ''].filter(Boolean).join(' ')}>
              학부모
            </span>
          </div>
        </div>
      ) : null}
    </>
  )
}

function ScheduleActionForm({
  target,
  onClose,
  onTimeSaved,
  onConfirmLock,
}: {
  target: ScheduleActionTarget
  onClose: () => void
  onTimeSaved: (scheduledAt: string) => void
  onConfirmLock: (locked: boolean) => void
}) {
  const queryClient = useQueryClient()
  const router = useRouter()
  const timeInputRef = useRef<HTMLInputElement>(null)
  const addToast = useToastStore((s) => s.addToast)
  const [timeValue, setTimeValue] = useState(() => seoulDatetimeLocal(new Date(target.scheduled_at)))
  const [busy, setBusy] = useState<'time' | 'send' | 'cancel' | null>(null)
  const [confirm, setConfirm] = useState<'send' | 'cancel' | null>(null)
  const [showContent, setShowContent] = useState(false)
  const currentValue = seoulDatetimeLocal(new Date(target.scheduled_at))
  const timeChanged = timeValue !== '' && timeValue !== currentValue
  const summary = `${target.title} · ${target.subtitle} · ${target.student_count}명`

  useEffect(() => {
    onConfirmLock(confirm != null)
    return () => onConfirmLock(false)
  }, [confirm, onConfirmLock])

  useEffect(() => {
    if (!confirm || busy) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setConfirm(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [busy, confirm])

  async function refresh() {
    invalidateLessonLists(queryClient)
    await queryClient.invalidateQueries({ queryKey: queryKeys.alimtalk.broadcastSchedules })
  }

  async function saveTime() {
    if (!timeChanged || busy) return
    setBusy('time')
    try {
      const scheduledAt = `${timeValue}:00+09:00`
      const saved =
        target.kind === 'lesson' && target.lesson_record_id != null
          ? await lessonService.updateSendSchedule(target.lesson_record_id, scheduledAt)
          : target.schedule_id != null
            ? await alimtalkService.updateBroadcastSchedule(target.schedule_id, scheduledAt)
            : null
      if (!saved) return
      onTimeSaved(saved.scheduled_at)
      setTimeValue(seoulDatetimeLocal(new Date(saved.scheduled_at)))
      await refresh()
      addToast({ variant: 'success', message: `${clockLabel(saved.scheduled_at)}로 바꿨어요.` })
    } catch (err) {
      addToast({ variant: 'error', message: apiErrorMessage(err, '예약 시각을 바꾸지 못했어요.') })
    } finally {
      setBusy(null)
    }
  }

  async function sendNow() {
    if (busy) return
    setBusy('send')
    try {
      if (target.kind === 'lesson' && target.lesson_record_id != null) {
        await lessonService.sendScheduledNow(target.lesson_record_id)
      } else if (target.schedule_id != null) {
        await alimtalkService.sendBroadcastScheduleNow(target.schedule_id)
      }
      await refresh()
      addToast({ variant: 'success', message: '발송을 시작했어요.' })
      onClose()
    } catch (err) {
      addToast({ variant: 'error', message: apiErrorMessage(err, '바로 보내지 못했어요.') })
    } finally {
      setBusy(null)
    }
  }

  async function cancelSchedule() {
    if (busy) return
    setBusy('cancel')
    try {
      if (target.kind === 'lesson' && target.lesson_record_id != null) {
        await lessonService.cancelSendSchedule(target.lesson_record_id)
      } else if (target.schedule_id != null) {
        await alimtalkService.cancelBroadcastSchedule(target.schedule_id)
      }
      await refresh()
      addToast({ variant: 'success', message: '예약을 취소했어요.' })
      onClose()
    } catch (err) {
      addToast({ variant: 'error', message: apiErrorMessage(err, '예약 취소에 실패했어요.') })
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className={scheduleActionStack}>
      <div className={scheduleActionHeader}>
        <div className={scheduleActionTitleBlock}>
          <h2 className={scheduleActionTitle}>알림톡 발송 예약</h2>
          <div className={scheduleActionSub}>
            <div className={scheduleActionMeta}>
              <span className={target.kind === 'lesson' ? scheduleActionClass : scheduleActionSubject}>{target.title}</span>
              <span className={scheduleActionDate}>{target.subtitle}</span>
              <span className={scheduleActionDate}>({target.student_count}명)</span>
            </div>
            {target.kind === 'broadcast' ? (
              <button
                type="button"
                className={scheduleActionLink}
                disabled={busy != null}
                onClick={() => setShowContent((open) => !open)}
              >
                {showContent ? '내용 닫기' : '내용 확인하기'}
                <ScheduleChevronLinkIcon width={16} height={16} />
              </button>
            ) : (
              <button
                type="button"
                className={scheduleActionLink}
                disabled={busy != null || target.lesson_record_id == null}
                onClick={() => {
                  if (target.lesson_record_id == null) return
                  onClose()
                  router.push(`/lesson/${target.lesson_record_id}`)
                }}
              >
                이 수업으로 이동
                <ScheduleChevronLinkIcon width={16} height={16} />
              </button>
            )}
          </div>
        </div>
        <button type="button" className={scheduleCloseButton} aria-label="닫기" onClick={onClose}>
          <CloseIcon width={24} height={24} />
        </button>
      </div>
      {showContent && target.kind === 'broadcast' ? <ScheduleContent target={target} /> : null}
      <div className={scheduleActionField}>
        <span className={scheduleActionLabel}>보낼 시각 (한국 시간)</span>
        <div className={scheduleActionPicker}>
          <button
            type="button"
            className={scheduleActionInputWrap}
            disabled={busy != null}
            onClick={() => {
              const input = timeInputRef.current
              if (!input || input.disabled) return
              try {
                input.showPicker()
              } catch {
                input.focus()
              }
            }}
          >
            <span className={scheduleActionInputText}>{formatScheduleInput(timeValue)}</span>
            <ScheduleCalendarIcon className={scheduleActionCalendar} width={16} height={16} />
          </button>
          <input
            ref={timeInputRef}
            type="datetime-local"
            className={scheduleActionInput}
            aria-label="보낼 시각 (한국 시간)"
            tabIndex={-1}
            min={seoulDatetimeLocal(new Date())}
            value={timeValue}
            disabled={busy != null}
            onChange={(event) => setTimeValue(event.target.value)}
          />
        </div>
        <p className={scheduleActionHint}>바꾼 시각에 맞춰 {target.student_count}명에게 알림톡이 발송돼요.</p>
      </div>
      <div className={scheduleActionButtons}>
        <button type="button" className={scheduleCancelButton} disabled={busy != null} onClick={() => setConfirm('cancel')}>
          {busy === 'cancel' ? '취소하는 중…' : '예약 취소'}
        </button>
        <button type="button" className={scheduleSendButton} disabled={busy != null} onClick={() => setConfirm('send')}>
          지금 보내기
        </button>
        <span className={scheduleActionSpacer} />
        <button
          type="button"
          className={scheduleSaveButton}
          disabled={busy != null || !timeChanged}
          onClick={() => void saveTime()}
        >
          {busy === 'time' ? '저장 중…' : '시간 저장'}
        </button>
      </div>
      <ConfirmModal
        isOpen={confirm === 'send'}
        onClose={() => {
          if (busy) return
          setConfirm(null)
        }}
        onConfirm={() => void sendNow()}
        title="지금 보낼까요?"
        descriptions={[summary, '예약 시각을 기다리지 않고 바로 발송합니다.']}
        confirmLabel={busy === 'send' ? '보내는 중…' : '지금 보내기'}
        confirmVariant="primary"
      />
      <ConfirmModal
        isOpen={confirm === 'cancel'}
        onClose={() => {
          if (busy) return
          setConfirm(null)
        }}
        onConfirm={() => void cancelSchedule()}
        title="예약을 취소할까요?"
        descriptions={[summary, '예약 알림톡이 발송되지 않습니다.']}
        confirmLabel={busy === 'cancel' ? '취소하는 중…' : '예약 취소'}
        confirmVariant="danger"
      />
    </div>
  )
}
