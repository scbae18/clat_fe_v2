'use client'

import { useState } from 'react'
import { createPortal } from 'react-dom'
import { MobileActions, MobileButton, MobileIcon, useMobileLayer } from '@/components/mobile/MobileUi'
import { MobileSearch, MobileTextButton } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import * as ui from '@/components/mobile/MobileUi.css'
import * as send from '@/app/(main)/lesson/[id]/_components/MobileAlimtalk/MobileAlimtalk.css'
import { hangulIncludes } from '@/lib/hangulSearch'
import { formatPhoneInput, normalizeKoreanMobile } from '@/lib/phone'
import { FilterChip } from '../../../_components/MobileAlimtalk/MobileAlimtalkShared'
import type { BroadcastRecipient } from '../BroadcastSendConfirm/BroadcastSendConfirm'
import * as styles from './MobileBroadcast.css'

function nameLine(rows: BroadcastRecipient[]) {
  const names = [...new Map(rows.map((row) => [row.studentId, row.name])).values()]
  const shown = names.slice(0, 3).join(', ')
  return names.length > 3 ? `${shown} 외 ${names.length - 3}명` : shown
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.boxRow}>
      <span className={styles.boxLabel}>{label}</span>
      <span className={styles.boxValue}>{value}</span>
    </div>
  )
}

export default function MobileBroadcastConfirm({
  noticeLabel,
  scheduledAtLabel,
  students,
  parents,
  onClose,
  onConfirm,
}: {
  noticeLabel: string
  scheduledAtLabel?: string
  students: BroadcastRecipient[]
  parents: BroadcastRecipient[]
  onClose: () => void
  onConfirm: () => void
}) {
  const groups = [
    { id: 'student', label: '학생', rows: students, names: nameLine(students) },
    { id: 'parent', label: '학부모', rows: parents, names: `${nameLine(parents)} 학부모` },
  ].filter((group) => group.rows.length > 0)
  const [listing, setListing] = useState(false)
  const [groupId, setGroupId] = useState(groups[0]?.id ?? 'student')
  const [query, setQuery] = useState('')
  const ref = useMobileLayer(true, () => (listing ? setListing(false) : onClose()))

  const group = groups.find((item) => item.id === groupId) ?? groups[0]
  const rows = (group?.rows ?? []).filter((row) => hangulIncludes(row.name, query.trim()))
  const total = students.length + parents.length
  const title = scheduledAtLabel ? '알림톡을 예약할까요?' : '알림톡을 보낼까요?'
  const audience = groups.map((item) => `${item.label} ${item.rows.length}명`).join('과 ')

  return createPortal(
    <div
      className={ui.dialogOverlay}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div ref={ref} className={styles.dialog} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1}>
        {listing ? (
          <>
            <div className={styles.rosterHead}>
              <button type="button" className={styles.rosterBack} aria-label="확인으로 돌아가기" onClick={() => setListing(false)}>
                <MobileIcon name="back-narrow" size={24} />
              </button>
              <h2 className={styles.dialogTitle}>{`받는 사람 ${total}명`}</h2>
            </div>
            <div className={styles.rosterChips} role="group" aria-label="받는 사람">
              {groups.map((item) => (
                <FilterChip
                  key={item.id}
                  on={item.id === group?.id}
                  label={`${item.label} ${item.rows.length}명`}
                  onClick={() => {
                    setGroupId(item.id)
                    setQuery('')
                  }}
                />
              ))}
            </div>
            <MobileSearch value={query} onChange={setQuery} placeholder="이름 검색" />
            <ul className={send.roster}>
              {rows.length === 0 ? <li className={kit.empty}>검색 결과가 없어요.</li> : null}
              {rows.map((row) => (
                <li key={row.id} className={send.rosterRow}>
                  <span className={styles.rosterName}>
                    <span className={send.seenCount}>{row.name}</span>
                    {row.className ? <span className={styles.rosterClass}>{row.className}</span> : null}
                  </span>
                  <span>{normalizeKoreanMobile(row.phone) ?? formatPhoneInput(row.phone)}</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <div className={styles.dialogHead}>
              <h2 className={styles.dialogTitle}>{title}</h2>
              <p className={styles.dialogText}>
                {`${audience}에게 알림톡을 ${scheduledAtLabel ? '예약합니다' : '보냅니다'}.`}
              </p>
            </div>
            <div className={styles.box}>
              {scheduledAtLabel ? <Row label="예약 시각" value={scheduledAtLabel} /> : null}
              <Row label="공지 종류" value={noticeLabel} />
              {groups.map((item) => (
                <Row key={item.id} label={item.label} value={item.names} />
              ))}
              <div className={styles.boxLink}>
                <MobileTextButton onClick={() => setListing(true)}>명단 보기</MobileTextButton>
              </div>
            </div>
          </>
        )}
        <div className={styles.actions}>
          <MobileActions>
            <MobileButton tone="gray" onClick={onClose}>
              취소
            </MobileButton>
            <MobileButton onClick={onConfirm}>{`${total}명에게 ${scheduledAtLabel ? '예약하기' : '보내기'}`}</MobileButton>
          </MobileActions>
        </div>
      </div>
    </div>,
    document.body,
  )
}
