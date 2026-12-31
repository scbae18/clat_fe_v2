'use client'

import { useState } from 'react'
import type { BroadcastRecipient } from '@/app/(main)/alimtalk/broadcast/_components/BroadcastSendConfirm/BroadcastSendConfirm'
import { MobileDialog } from '@/components/mobile/MobileUi'
import { MobileChip, MobileNotice, MobileSearch, MobileTextButton } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import { hangulIncludes } from '@/lib/hangulSearch'
import { formatPhoneInput, normalizeKoreanMobile } from '@/lib/phone'
import * as styles from './MobileAlimtalk.css'

function nameLine(rows: BroadcastRecipient[]) {
  const names = [...new Map(rows.map((row) => [row.studentId, row.name])).values()]
  const shown = names.slice(0, 3).join(', ')
  return names.length > 3 ? `${shown} 외 ${names.length - 3}명` : shown
}

export default function MobileSendConfirm({
  count,
  caution,
  students,
  parents,
  onClose,
  onConfirm,
}: {
  count: number
  caution?: string
  students: BroadcastRecipient[]
  parents: BroadcastRecipient[]
  onClose: () => void
  onConfirm: () => void
}) {
  const groups = [
    { id: 'parent', label: '학부모', rows: parents, names: `${nameLine(parents)} 학부모` },
    { id: 'student', label: '학생', rows: students, names: nameLine(students) },
  ].filter((group) => group.rows.length > 0)
  const [open, setOpen] = useState(false)
  const [groupId, setGroupId] = useState(groups[0]?.id ?? 'parent')
  const [query, setQuery] = useState('')
  const group = groups.find((item) => item.id === groupId) ?? groups[0]
  const rows = (group?.rows ?? []).filter((row) => hangulIncludes(row.name, query.trim()))

  return (
    <MobileDialog
      open
      centered
      title={`${count}명에게 알림톡을 보낼까요?`}
      description={'보낸 뒤에는 취소할 수 없어요.\n보낸 문자는 알림톡 > 보낸 문자에서 볼 수 있어요.'}
      confirmLabel="보내기"
      tour="alimtalk-send"
      onClose={onClose}
      onConfirm={onConfirm}
    >
      {caution ? <p className={styles.caution}>{caution}</p> : null}
      <MobileNotice tone="gray">
        {groups.map((item) => (
          <div key={item.id} className={styles.summaryRow}>
            <span>
              {item.label} {item.rows.length}명
            </span>
            <span className={styles.summaryValue}>{item.names}</span>
          </div>
        ))}
        <MobileTextButton aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? '명단 접기' : '명단 보기'}
        </MobileTextButton>
      </MobileNotice>
      {open ? (
        <>
          {groups.length > 1 ? (
            <div className={kit.chips}>
              {groups.map((item) => (
                <MobileChip
                  key={item.id}
                  on={item.id === group?.id}
                  onClick={() => {
                    setGroupId(item.id)
                    setQuery('')
                  }}
                >
                  {item.label} {item.rows.length}명
                </MobileChip>
              ))}
            </div>
          ) : null}
          <MobileSearch value={query} onChange={setQuery} placeholder="이름 검색" />
          <ul className={styles.roster}>
            {rows.length === 0 ? <li className={kit.empty}>검색 결과가 없어요.</li> : null}
            {rows.map((row) => (
              <li key={row.id} className={styles.rosterRow}>
                <span className={styles.seenCount}>{row.name}</span>
                <span>{normalizeKoreanMobile(row.phone) ?? formatPhoneInput(row.phone)}</span>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </MobileDialog>
  )
}
