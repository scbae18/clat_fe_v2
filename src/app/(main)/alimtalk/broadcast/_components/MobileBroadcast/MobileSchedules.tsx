'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { MobileActions, MobileButton, MobileDialog, MobileIcon, MobileSheet } from '@/components/mobile/MobileUi'
import { MobileBadge, MobileSmallButton, MobileTextButton } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import { apiErrorMessage } from '@/lib/api/http'
import { invalidateLessonLists, queryKeys } from '@/lib/queryKeys'
import { alimtalkService, type BroadcastSchedule } from '@/services/alimtalk'
import { lessonService } from '@/services/lesson'
import { useToastStore } from '@/stores/toastStore'
import {
  MessageKind,
  ScheduleFields,
  scheduleLabel,
  seoulNow,
} from '../../../_components/MobileAlimtalk/MobileAlimtalkShared'
import * as shared from '../../../_components/MobileAlimtalk/MobileAlimtalkShared.css'
import { BROADCAST_NOTICE_LABEL } from '../../_lib/broadcastNotice'
import * as styles from './MobileBroadcast.css'

interface Schedule {
  key: string
  kind: 'lesson' | 'broadcast'
  id: number
  at: string
  title: string
  sub: string
  count: number
  broadcast?: BroadcastSchedule
}

function lessonDay(date: string) {
  const [, month, day] = date.split('-')
  return `${Number(month)}월 ${Number(day)}일 수업`
}

function Kind({ item }: { item: Schedule }) {
  return item.kind === 'lesson' ? (
    <MessageKind className={item.title} type="수업 문자" sub={item.sub} />
  ) : (
    <MessageKind type="공지 문자" sub={item.title} />
  )
}

function ScheduleSheet({ item, onClose }: { item: Schedule; onClose: () => void }) {
  const router = useRouter()
  const queryClient = useQueryClient()
  const addToast = useToastStore((s) => s.addToast)
  const saved = seoulNow(new Date(item.at))
  const [value, setValue] = useState(saved)
  const [busy, setBusy] = useState<'time' | 'send' | 'cancel' | null>(null)
  const [confirm, setConfirm] = useState<'send' | 'cancel' | null>(null)
  const lesson = item.kind === 'lesson'
  const summary = `${item.title} · ${item.sub} · ${item.count}명`
  const close = () => {
    if (!busy) onClose()
  }

  const run = async (kind: 'time' | 'send' | 'cancel', task: () => Promise<string>, fallback: string) => {
    if (busy) return
    setBusy(kind)
    try {
      const message = await task()
      invalidateLessonLists(queryClient)
      await queryClient.invalidateQueries({ queryKey: queryKeys.alimtalk.broadcastSchedules })
      addToast({ variant: 'success', message })
      if (kind !== 'time') onClose()
    } catch (err) {
      addToast({ variant: 'error', message: apiErrorMessage(err, fallback) })
    } finally {
      setBusy(null)
    }
  }

  const saveTime = () =>
    run(
      'time',
      async () => {
        const at = `${value}:00+09:00`
        const res = lesson
          ? await lessonService.updateSendSchedule(item.id, at)
          : await alimtalkService.updateBroadcastSchedule(item.id, at)
        setValue(seoulNow(new Date(res.scheduled_at)))
        return `${scheduleLabel(res.scheduled_at)}로 바꿨어요.`
      },
      '예약 시각을 바꾸지 못했어요.',
    )
  const sendNow = () =>
    run(
      'send',
      async () => {
        if (lesson) await lessonService.sendScheduledNow(item.id)
        else await alimtalkService.sendBroadcastScheduleNow(item.id)
        return '발송을 시작했어요.'
      },
      '바로 보내지 못했어요.',
    )
  const cancel = () =>
    run(
      'cancel',
      async () => {
        if (lesson) await lessonService.cancelSendSchedule(item.id)
        else await alimtalkService.cancelBroadcastSchedule(item.id)
        return '예약을 취소했어요.'
      },
      '예약 취소에 실패했어요.',
    )

  const broadcast = item.broadcast
  const names = (broadcast?.students ?? []).map((s) => s.student_name.trim()).filter(Boolean)

  return (
    <>
      <MobileSheet
        open
        onClose={close}
        label="알림톡 발송 예약"
        title="알림톡 발송 예약"
        subtitle={summary}
        gap="md"
        footer={
          <>
            <MobileActions>
              <MobileButton tone="gray" disabled={busy != null} onClick={() => setConfirm('cancel')}>
                예약 취소
              </MobileButton>
              <MobileButton tone="gray" disabled={busy != null} onClick={() => setConfirm('send')}>
                지금 보내기
              </MobileButton>
            </MobileActions>
            <MobileActions>
              <MobileButton disabled={busy != null || value === saved || value < seoulNow()} onClick={() => void saveTime()}>
                {busy === 'time' ? '저장 중…' : '시간 저장'}
              </MobileButton>
            </MobileActions>
          </>
        }
      >
        {broadcast ? (
          <div className={kit.group}>
            <p className={styles.savedBody}>{broadcast.body?.trim() || '안내사항이 없습니다.'}</p>
            {names.length > 0 ? (
              <div className={styles.savedPeople}>
                <span>{names.join(', ')}</span>
                <span className={styles.tags}>
                  {broadcast.channel !== 'STUDENT' ? <MobileBadge tone="brand">학부모</MobileBadge> : null}
                  {broadcast.channel !== 'PARENT' ? <MobileBadge tone="brand">학생</MobileBadge> : null}
                </span>
              </div>
            ) : null}
          </div>
        ) : (
          <MobileSmallButton tone="soft" full disabled={busy != null} onClick={() => router.push(`/lesson/${item.id}`)}>
            이 수업으로 이동
          </MobileSmallButton>
        )}
        <ScheduleFields value={value} onChange={setValue} />
        <p className={styles.caption}>{`한국 시간 기준이에요. 바꾼 시각에 맞춰 ${item.count}명에게 알림톡이 발송돼요.`}</p>
      </MobileSheet>
      <MobileDialog
        open={confirm === 'send'}
        centered
        title="지금 보낼까요?"
        description={`${summary}\n예약 시각을 기다리지 않고 바로 발송합니다.`}
        confirmLabel={busy === 'send' ? '보내는 중…' : '지금 보내기'}
        busy={busy != null}
        onClose={() => !busy && setConfirm(null)}
        onConfirm={() => void sendNow()}
      />
      <MobileDialog
        open={confirm === 'cancel'}
        centered
        tone="danger"
        title="예약을 취소할까요?"
        description={`${summary}\n예약 알림톡이 발송되지 않습니다.`}
        confirmLabel={busy === 'cancel' ? '취소하는 중…' : '예약 취소'}
        busy={busy != null}
        onClose={() => !busy && setConfirm(null)}
        onConfirm={() => void cancel()}
      />
    </>
  )
}

/** PC 사이드바의 발송 예약 관리. 모바일에는 사이드바가 없어 여기에 둔다. */
export default function MobileSchedules({ broadcasts }: { broadcasts: BroadcastSchedule[] }) {
  const [openKey, setOpenKey] = useState<string | null>(null)
  const [all, setAll] = useState(false)
  const lessons = useQuery({
    queryKey: queryKeys.lessons.sendSchedules,
    queryFn: () => lessonService.listSendSchedules(),
  })
  const items: Schedule[] = [
    ...(lessons.data ?? []).map((row) => ({
      key: `lesson-${row.lesson_record_id}`,
      kind: 'lesson' as const,
      id: row.lesson_record_id,
      at: row.scheduled_at,
      title: row.class_name,
      sub: lessonDay(row.lesson_date),
      count: row.student_count,
    })),
    ...broadcasts.map((row) => ({
      key: `broadcast-${row.id}`,
      kind: 'broadcast' as const,
      id: row.id,
      at: row.scheduled_at,
      title: BROADCAST_NOTICE_LABEL[row.notice_type],
      sub: `${scheduleLabel(row.scheduled_at).split(' ').slice(0, 2).join(' ')} 발송`,
      count: row.student_count,
      broadcast: row,
    })),
  ].sort((a, b) => a.at.localeCompare(b.at) || a.key.localeCompare(b.key))

  if (items.length === 0) return null
  const opened = items.find((item) => item.key === openKey)
  const shown = all ? items : items.slice(0, 3)

  return (
    <section className={styles.schedules} aria-label="알림톡 발송 예약">
      <h2 className={shared.heading}>{`발송 예약 ${items.length}건`}</h2>
      <div className={styles.cards}>
        {shown.map((item) => (
          <button key={item.key} type="button" className={styles.card} onClick={() => setOpenKey(item.key)}>
            <span className={styles.cardCopy}>
              <span className={styles.scheduleTime}>
                <MobileIcon name="clock" size={16} />
                {scheduleLabel(item.at)}
              </span>
              <Kind item={item} />
              <span className={styles.cardText}>{`받는 학생 ${item.count}명`}</span>
            </span>
            <MobileIcon name="chevron-right-24" size={24} />
          </button>
        ))}
      </div>
      {!all && items.length > shown.length ? (
        <MobileTextButton onClick={() => setAll(true)}>{`${items.length - shown.length}건 더 보기`}</MobileTextButton>
      ) : null}
      {opened ? <ScheduleSheet key={opened.key} item={opened} onClose={() => setOpenKey(null)} /> : null}
    </section>
  )
}
