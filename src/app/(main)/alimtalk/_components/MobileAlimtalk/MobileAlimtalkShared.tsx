'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { MobileIcon, ProfileAvatarButton } from '@/components/mobile/MobileUi'
import { MobileAppBar } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import * as send from '@/app/(main)/lesson/[id]/_components/MobileAlimtalk/MobileAlimtalk.css'
import ScheduleDateField from '@/app/(main)/lesson/[id]/_components/AlimtalkSendModal/ScheduleDateField'
import ScheduleTimeField from '@/app/(main)/lesson/[id]/_components/AlimtalkSendModal/ScheduleTimeField'
import * as styles from './MobileAlimtalkShared.css'

const TABS = [
  { id: 'broadcast', href: '/alimtalk/broadcast', label: '공지 보내기' },
  { id: 'history', href: '/alimtalk/history', label: '보낸 문자' },
] as const

export function MobileAlimtalkHome({ active, children }: { active: 'broadcast' | 'history'; children: ReactNode }) {
  return (
    <div className={`${kit.page} ${styles.screen}`}>
      <MobileAppBar title="알림톡">
        <ProfileAvatarButton tone="brand" />
      </MobileAppBar>
      <div className={styles.body}>
        <nav className={styles.tabs} aria-label="알림톡">
          {TABS.map((tab) => (
            <Link
              key={tab.id}
              href={tab.href}
              className={styles.tab}
              aria-current={tab.id === active ? 'page' : undefined}
              data-tour={`alimtalk-tab-${tab.id}`}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
        {children}
      </div>
    </div>
  )
}

export function FilterChip({
  on,
  label,
  count,
  onClick,
}: {
  on: boolean
  label: string
  count?: number
  onClick: () => void
}) {
  return (
    <button type="button" className={styles.chip} aria-pressed={on} onClick={onClick}>
      {label}
      {count != null ? <span className={styles.chipCount}>{count}</span> : null}
    </button>
  )
}

export function SendStatus({ tone, label }: { tone: 'success' | 'fail' | 'pending'; label: string }) {
  return (
    <span className={styles.status} data-tone={tone}>
      {tone === 'pending' ? (
        <span className={styles.pendingDot} aria-hidden />
      ) : (
        <MobileIcon name={tone === 'fail' ? 'dot-fail' : 'dot-ready'} size={8} />
      )}
      {label}
    </span>
  )
}

export function MessageKind({
  className,
  type,
  sub,
}: {
  className?: string | null
  type: string
  sub?: string | null
}) {
  return (
    <span className={styles.kind}>
      {className ? <span className={styles.kindClass}>{className}</span> : null}
      <span className={styles.kindType}>{type}</span>
      {sub ? (
        <span className={styles.kindSub}>
          <span className={styles.kindBar} aria-hidden />
          <span className={styles.kindText}>{sub}</span>
        </span>
      ) : null}
    </span>
  )
}

export function seoulNow(date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const read = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? ''
  const hour = read('hour') === '24' ? '00' : read('hour')
  return `${read('year')}-${read('month')}-${read('day')}T${hour}:${read('minute')}`
}

export function scheduleLabel(iso: string): string {
  const value = seoulNow(new Date(iso))
  return `${Number(value.slice(5, 7))}월 ${Number(value.slice(8, 10))}일 ${value.slice(11, 16)}`
}

export function ScheduleFields({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const now = seoulNow()
  const today = now.slice(0, 10)
  const nowTime = now.slice(11, 16)
  const date = value.slice(0, 10)
  const time = value.slice(11, 16)
  return (
    <>
      <div className={kit.field}>
        <span className={kit.fieldLabel}>날짜</span>
        <ScheduleDateField
          value={date}
          minDate={today}
          buttonClassName={send.dateField}
          onChange={(next) => onChange(`${next}T${next === today && time < nowTime ? nowTime : time}`)}
        />
      </div>
      <div className={`${kit.field} ${send.timeField}`}>
        <span className={kit.fieldLabel}>시각</span>
        <ScheduleTimeField
          value={time}
          nowTime={nowTime}
          minTime={date === today ? nowTime : undefined}
          onChange={(next) => {
            if (`${date}T${next}` < seoulNow()) return
            onChange(`${date}T${next}`)
          }}
        />
      </div>
    </>
  )
}
