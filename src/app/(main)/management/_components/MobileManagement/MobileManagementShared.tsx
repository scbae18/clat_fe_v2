'use client'

import type { ReactNode } from 'react'
import { MobileSheet } from '@/components/mobile/MobileUi'
import { MobileBadge, MobileCheck, MobileOption } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import { formatCompletionRatePercent } from '@/lib/completionRate'
import { formatListLabel } from '@/lib/formatListLabel'
import { listParentPhones } from '@/lib/parentPhones'
import type { Student } from '@/types/student'
import * as styles from './MobileManagement.css'

const DAY_NAMES = ['일', '월', '화', '수', '목', '금', '토']

export function dayList(days: number[]) {
  return days.map((day) => DAY_NAMES[day]).filter(Boolean).join(', ')
}

/** 사흘 이상 이어지면 '월~금'처럼 줄인다. */
export function dayRange(days: number[]) {
  const sorted = [...days].sort((a, b) => a - b)
  const consecutive = sorted.length >= 3 && sorted.every((day, index) => index === 0 || day === sorted[index - 1] + 1)
  return consecutive ? `${DAY_NAMES[sorted[0]]}~${DAY_NAMES[sorted[sorted.length - 1]]}` : dayList(sorted)
}

export function Tabs<T extends string>({
  label,
  value,
  items,
  onChange,
}: {
  label: string
  value: string
  items: Array<{ id: T; label: string; tour?: string }>
  onChange: (id: T) => void
}) {
  return (
    <div className={styles.tabs} role="tablist" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          className={styles.tab}
          aria-selected={item.id === value}
          data-tour={item.tour}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

export function Heading({ title, count, gap, children }: { title: string; count?: ReactNode; gap?: boolean; children?: ReactNode }) {
  return (
    <h2 className={styles.heading} data-tight={gap ? 'true' : undefined}>
      {title}
      {count != null ? <span className={styles.count}>{count}</span> : null}
      {children}
    </h2>
  )
}

export function OptionSheet<T extends string>({
  open,
  title,
  value,
  options,
  onSelect,
  onClose,
}: {
  open: boolean
  title: string
  value: T
  options: Array<{ label: string; value: T }>
  onSelect: (value: T) => void
  onClose: () => void
}) {
  return (
    <MobileSheet open={open} onClose={onClose} label={title} title={title} gap="md">
      <div className={kit.optionList} role="radiogroup" aria-label={title}>
        {options.map((option) => (
          <MobileOption
            key={option.value}
            on={option.value === value}
            name={option.label}
            onSelect={() => {
              onSelect(option.value)
              onClose()
            }}
          />
        ))}
      </div>
    </MobileSheet>
  )
}

function Cell({ label, value, muted = false, title }: { label: string; value?: string | null; muted?: boolean; title?: string }) {
  const shown = value?.trim()
  return (
    <span className={styles.cell}>
      <span className={styles.cellLabel}>{label}</span>
      <span className={styles.cellValue} data-muted={muted || !shown} title={title}>
        {shown || '-'}
      </span>
    </span>
  )
}

export function StudentCards({
  students,
  className,
  selectionMode = false,
  selectedIds = [],
  onToggle,
  onOpen,
}: {
  students: Student[]
  /** 반 상세에서는 지금 반 이름을 보여 준다. */
  className?: string
  selectionMode?: boolean
  selectedIds?: number[]
  onToggle: (id: number) => void
  onOpen: (id: number) => void
}) {
  const tour = useTutorial()
  return (
    <div className={styles.studentList}>
      {students.map((student) => {
        const locked = Boolean(student.locked)
        const selected = selectionMode && !locked && selectedIds.includes(student.id)
        const percent = formatCompletionRatePercent(student.completion_rate)
        const tracked = (student.total_tracked_items ?? 0) > 0
        const low = tracked && student.total_incomplete_items !== 0 && student.completion_rate < 0.7
        const parents = listParentPhones(student)
        const classes = formatListLabel(className ? [className] : (student.classes ?? []).map((cls) => cls.name))
        const remaining = !tracked
          ? student.has_lesson_record
            ? ''
            : '기록 없음'
          : student.completion_rate === 1
            ? '모두 완료'
            : student.total_incomplete_items
              ? `${student.total_incomplete_items}개 남음`
              : ''
        return (
          <button
            key={student.id}
            type="button"
            className={styles.studentCard}
            data-surface={className ? 'page' : undefined}
            data-locked={locked}
            role={selectionMode ? 'checkbox' : undefined}
            aria-checked={selectionMode ? selected : undefined}
            disabled={locked}
            data-tour={tour.studentId === student.id ? 'tutorial-student' : undefined}
            onClick={() => (selectionMode ? onToggle(student.id) : onOpen(student.id))}
          >
            <span className={styles.studentTop}>
              {selectionMode ? <MobileCheck on={selected} /> : null}
              <span className={styles.avatar} aria-hidden>
                {student.name.trim().slice(0, 1)}
              </span>
              <span className={styles.studentName}>{student.name}</span>
              {locked ? (
                <MobileBadge>잠김</MobileBadge>
              ) : remaining ? (
                <span className={styles.remaining} data-low={low}>
                  {remaining}
                </span>
              ) : null}
            </span>
            <span className={styles.studentGrid}>
              <span className={styles.studentLeft}>
                <Cell label="학생 전화" value={student.phone} />
                <span className={styles.cell}>
                  <span className={styles.cellLabel}>학부모 전화</span>
                  <span>
                    {parents.length === 0 ? (
                      <span className={styles.cellValue} data-muted="true">
                        -
                      </span>
                    ) : (
                      parents.map((phone) => (
                        <span key={phone} className={styles.cellValue}>
                          {phone}
                        </span>
                      ))
                    )}
                  </span>
                </span>
                <span className={styles.cell}>
                  <span className={styles.cellLabel}>과제 완료율</span>
                  <span className={styles.rate} data-low={low} data-empty={!tracked}>
                    <span className={styles.track}>
                      <svg width="100%" height={8} aria-hidden>
                        <rect width={`${tracked ? Math.max(0, Math.min(100, percent)) : 0}%`} height={8} rx={4} fill="currentColor" />
                      </svg>
                    </span>
                    <span className={styles.rateValue}>{tracked ? `${percent}%` : '-'}</span>
                  </span>
                </span>
              </span>
              <span className={styles.studentRight}>
                <Cell label="소속 반" value={classes.display} muted title={classes.full} />
                <Cell label="학교" value={student.school_name} />
                <Cell label="학년" value={student.grade} />
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
