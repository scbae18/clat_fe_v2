'use client'

import { useEffect, useMemo, useState } from 'react'
import { useTabPanelMotion } from '@/components/common/TabIndicator/useTabPanelMotion'
import { createPortal } from 'react-dom'
import Button from '@/components/common/Button'
import { useRegisterModal } from '@/components/common/Modal/useRegisterModal'
import ArrowLeftIcon from '@/assets/icons/icon-arrow-left.svg'
import SearchIcon from '@/assets/icons/icon-search.svg'
import { hangulIncludes } from '@/lib/hangulSearch'
import { formatPhoneInput, normalizeKoreanMobile } from '@/lib/phone'
import * as styles from './BroadcastSendConfirm.css'

export type BroadcastRecipient = {
  id: string
  studentId: number
  name: string
  className: string
  phone: string
}

type Audience = 'student' | 'parent'

interface BroadcastSendConfirmProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  /** 없으면 공지 종류 행을 보여 주지 않는다. */
  noticeLabel?: string
  /** 값이 있으면 예약 확인. 없으면 즉시 발송 확인. */
  scheduledAtLabel?: string
  /** 제목 아래 빨간색 안내. 미확인 건수 등. */
  caution?: string
  confirmTour?: string
  students: BroadcastRecipient[]
  parents: BroadcastRecipient[]
}

function displayPhone(raw: string): string {
  return normalizeKoreanMobile(raw) ?? formatPhoneInput(raw)
}

function uniqueNames(rows: BroadcastRecipient[]): string[] {
  const seen = new Set<number>()
  const names: string[] = []
  for (const row of rows) {
    if (seen.has(row.studentId)) continue
    seen.add(row.studentId)
    names.push(row.name)
  }
  return names
}

function nameLine(rows: BroadcastRecipient[], tail?: string): string {
  const names = uniqueNames(rows)
  if (names.length === 0) return ''
  const shown = names.slice(0, 3).join(', ')
  const extra = names.length - 3
  const body = extra > 0 ? `${shown} 외 ${extra}명` : shown
  return tail ? `${body} ${tail}` : body
}

function audienceSentence(studentCount: number, parentCount: number, scheduling: boolean): string {
  const action = scheduling ? '예약합니다' : '보냅니다'
  if (studentCount > 0 && parentCount > 0) {
    return `학생 ${studentCount}명과 학부모 ${parentCount}명에게 알림톡을 ${action}.`
  }
  if (studentCount > 0) return `학생 ${studentCount}명에게 알림톡을 ${action}.`
  return `학부모 ${parentCount}명에게 알림톡을 ${action}.`
}

export default function BroadcastSendConfirm({
  isOpen,
  onClose,
  onConfirm,
  noticeLabel,
  scheduledAtLabel,
  caution,
  confirmTour,
  students,
  parents,
}: BroadcastSendConfirmProps) {
  const [mounted, setMounted] = useState(false)
  const [view, setView] = useState<'summary' | 'list'>('summary')
  const [audience, setAudience] = useState<Audience>('student')
  const { viewTab: viewAudience, panelMotionClass } = useTabPanelMotion(audience)
  const [query, setQuery] = useState('')
  useRegisterModal(isOpen)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    setView('summary')
    setQuery('')
    setAudience(students.length > 0 ? 'student' : 'parent')
  }, [isOpen, students.length])

  const total = students.length + parents.length
  const scheduling = scheduledAtLabel != null && scheduledAtLabel.length > 0
  const sendLabel = scheduling ? `${total}명에게 예약하기` : `${total}명에게 보내기`
  const rows = viewAudience === 'student' ? students : parents
  const visibleRows = useMemo(
    () => rows.filter((row) => hangulIncludes(row.name, query.trim())),
    [rows, query]
  )

  if (!isOpen || !mounted) return null

  const showStudent = students.length > 0
  const showParent = parents.length > 0

  return createPortal(
    <div
      className={styles.overlay}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      role="presentation"
    >
      <div
        className={`${styles.dialog} ${view === 'summary' ? styles.summary : styles.roster}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="broadcast-send-confirm-title"
        onClick={(event) => event.stopPropagation()}
      >
        {view === 'summary' ? (
          <>
            <div className={styles.scroll}>
              <div className={styles.summaryStack}>
                <h2 id="broadcast-send-confirm-title" className={styles.title}>
                  {scheduling ? '알림톡을 예약할까요?' : '알림톡을 보낼까요?'}
                </h2>
                <div className={styles.lead}>
                  <p className={styles.subtitle}>
                    {audienceSentence(students.length, parents.length, scheduling)}
                  </p>
                  {caution ? <p className={styles.caution}>{caution}</p> : null}
                </div>
                <div className={styles.summaryBox}>
                  {scheduledAtLabel ? (
                    <div className={styles.summaryRow}>
                      <span className={styles.summaryLabel}>예약 시각</span>
                      <span className={styles.summaryValue}>{scheduledAtLabel}</span>
                    </div>
                  ) : null}
                  {noticeLabel ? (
                    <div className={styles.summaryRow}>
                      <span className={styles.summaryLabel}>공지 종류</span>
                      <span className={styles.summaryValue}>{noticeLabel}</span>
                    </div>
                  ) : null}
                  {showStudent ? (
                    <div className={styles.summaryRow}>
                      <span className={styles.summaryLabel}>학생</span>
                      <span className={styles.summaryValue}>{nameLine(students)}</span>
                    </div>
                  ) : null}
                  {showParent ? (
                    <div className={styles.summaryRow}>
                      <span className={styles.summaryLabel}>학부모</span>
                      <span className={styles.summaryValue}>{nameLine(parents, '학부모')}</span>
                    </div>
                  ) : null}
                  <div className={styles.rosterLinkWrap}>
                    <button
                      type="button"
                      className={styles.rosterLink}
                      onClick={() => setView('list')}
                    >
                      명단 보기
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <Actions
              sendLabel={sendLabel}
              onClose={onClose}
              onConfirm={onConfirm}
              confirmTour={confirmTour}
            />
          </>
        ) : (
          <>
            <div className={styles.scroll}>
              <div className={styles.header}>
                <button
                  type="button"
                  className={styles.backButton}
                  aria-label="확인으로 돌아가기"
                  onClick={() => setView('summary')}
                >
                  <ArrowLeftIcon width={24} height={24} />
                </button>
                <h2
                  id="broadcast-send-confirm-title"
                  className={`${styles.title} ${styles.titleStart}`}
                >
                  {`받는 사람 ${total}명`}
                </h2>
              </div>
              <div className={styles.tabs} role="tablist" aria-label="받는 사람">
                {showStudent ? (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={audience === 'student'}
                    className={styles.tabRecipe({ selected: audience === 'student' })}
                    onClick={() => {
                      setAudience('student')
                      setQuery('')
                    }}
                  >
                    {`학생 ${students.length}명`}
                  </button>
                ) : null}
                {showParent ? (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={audience === 'parent'}
                    className={styles.tabRecipe({ selected: audience === 'parent' })}
                    onClick={() => {
                      setAudience('parent')
                      setQuery('')
                    }}
                  >
                    {`학부모 ${parents.length}명`}
                  </button>
                ) : null}
              </div>
              <label className={styles.search}>
                <SearchIcon width={16} height={16} aria-hidden />
                <input
                  className={styles.searchInput}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="이름 검색"
                  aria-label="이름 검색"
                />
              </label>
              <div className={`${styles.list} ${panelMotionClass}`} role="list">
                {visibleRows.length === 0 ? (
                  <p className={styles.empty}>검색 결과가 없어요.</p>
                ) : (
                  visibleRows.map((row) => (
                    <div key={row.id} className={styles.row} role="listitem">
                      <div className={styles.nameGroup}>
                        <span className={styles.name}>{row.name}</span>
                        {row.className ? (
                          <span className={styles.className}>{row.className}</span>
                        ) : null}
                      </div>
                      <span className={styles.phone}>{displayPhone(row.phone)}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
            <Actions
              sendLabel={sendLabel}
              onClose={onClose}
              onConfirm={onConfirm}
              confirmTour={confirmTour}
            />
          </>
        )}
      </div>
    </div>,
    document.body
  )
}

function Actions({
  sendLabel,
  onClose,
  onConfirm,
  confirmTour,
}: {
  sendLabel: string
  onClose: () => void
  onConfirm: () => void
  confirmTour?: string
}) {
  return (
    <div className={styles.actions}>
      <div className={styles.actionSlot}>
        <Button variant="ghost" size="form" fullWidth onClick={onClose}>
          취소
        </Button>
      </div>
      <div className={styles.actionSlot}>
        <Button
          variant="primary"
          size="form"
          fullWidth
          className={styles.sendButton}
          onClick={onConfirm}
          data-tour={confirmTour}
        >
          {sendLabel}
        </Button>
      </div>
    </div>
  )
}
