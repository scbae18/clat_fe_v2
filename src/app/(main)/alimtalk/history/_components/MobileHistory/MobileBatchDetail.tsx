'use client'

import { useState } from 'react'
import { MobileIcon } from '@/components/mobile/MobileUi'
import { MobileAppBar, MobileSmallButton, MobileTextButton } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import * as send from '@/app/(main)/lesson/[id]/_components/MobileAlimtalk/MobileAlimtalk.css'
import type { AlimtalkBatchDetail, AlimtalkBatchListItem, AlimtalkBatchMessage, AlimtalkBatchType } from '@/services/alimtalk'
import { useToastStore } from '@/stores/toastStore'
import { FilterChip, MessageKind, SendStatus } from '../../../_components/MobileAlimtalk/MobileAlimtalkShared'
import * as shared from '../../../_components/MobileAlimtalk/MobileAlimtalkShared.css'
import {
  canResendMessage,
  channelLabel,
  deliveryNote,
  formatSent,
  groupMessages,
  guidanceText,
  previewTitle,
} from '../../_lib/historyShared'
import * as styles from './MobileHistory.css'

const PAGE_SIZE = 6
type Filter = 'all' | 'complete' | 'fail'

const TYPE_LABEL: Record<AlimtalkBatchType, string> = {
  LESSON: '수업 문자',
  ATTENDANCE: '출결 문자',
  BROADCAST: '공지 문자',
  TEST: '공지 문자',
}

export function BatchKind({ row }: { row: AlimtalkBatchListItem }) {
  return <MessageKind className={row.class_name} type={TYPE_LABEL[row.type] ?? '공지 문자'} sub={row.template_name} />
}

function LineStatus({ message }: { message: AlimtalkBatchMessage }) {
  if (message.status === 'SUCCESS') return <SendStatus tone="success" label="발송 완료" />
  if (message.status === 'PENDING') return <SendStatus tone="pending" label="보내는 중" />
  return <SendStatus tone="fail" label="실패" />
}

const hasFail = (messages: AlimtalkBatchMessage[]) => messages.some((m) => m.status === 'FAIL')
const allDone = (messages: AlimtalkBatchMessage[]) => messages.every((m) => m.status === 'SUCCESS')

export default function MobileBatchDetail({
  row,
  detail,
  selectedId,
  resending,
  onSelect,
  onResendAll,
  onResendStudent,
  onBack,
}: {
  row: AlimtalkBatchListItem
  detail: AlimtalkBatchDetail | undefined
  selectedId: number | null
  resending: boolean
  onSelect: (id: number) => void
  onResendAll: () => void
  onResendStudent: (id: number) => void
  onBack: () => void
}) {
  const addToast = useToastStore((s) => s.addToast)
  const [filter, setFilter] = useState<Filter>('all')
  const [shown, setShown] = useState(PAGE_SIZE)
  const messages = detail?.messages ?? []
  const grouped = groupMessages(messages)
  const failStudents = grouped.filter(([, g]) => hasFail(g.messages)).length
  const doneStudents = grouped.filter(([, g]) => allDone(g.messages)).length
  const resendCount = messages.filter(canResendMessage).length
  const parentCount = messages.filter((m) => m.phone_type !== 'STUDENT').length
  const studentCount = messages.length - parentCount
  const filtered = grouped.filter(([, g]) =>
    filter === 'fail' ? hasFail(g.messages) : filter === 'complete' ? allDone(g.messages) : true,
  )
  const visible = filtered.slice(0, shown)
  const hidden = filtered.length - visible.length
  const filters: Array<[Filter, string, number]> = [
    ['all', '전체', grouped.length],
    ['complete', '발송 완료', doneStudents],
    ['fail', '실패', failStudents],
  ]

  const copy = async (body: string) => {
    try {
      await navigator.clipboard.writeText(body)
      addToast({ variant: 'success', message: '문자를 복사했어요.' })
    } catch {
      addToast({ variant: 'error', message: '문자를 복사하지 못했어요.' })
    }
  }

  return (
    <div className={`${kit.page} ${shared.screen} ${styles.detail}`}>
      <MobileAppBar title="보낸 문자 상세" backIcon="back-narrow" onBack={onBack}>
        {resendCount > 0 ? (
          <MobileSmallButton tone="soft" disabled={resending} onClick={onResendAll}>
            <MobileIcon name="resend" size={16} />
            {`실패한 ${resendCount}건 재발송`}
          </MobileSmallButton>
        ) : null}
      </MobileAppBar>
      <div className={styles.body}>
        <div className={styles.head}>
          <h2 className={styles.date}>{formatSent(row.sent_at)}</h2>
          <BatchKind row={row} />
        </div>
        {!detail ? (
          <p className={kit.empty}>상세 내역을 불러오는 중…</p>
        ) : (
          <>
            <div className={styles.summary}>
              <div className={send.summaryRow}>
                <span>받는 사람</span>
                <span className={send.summaryValue}>
                  {parentCount > 0 ? <span>{`학부모 ${parentCount}명`}</span> : null}
                  {studentCount > 0 ? <span>{`학생 ${studentCount}명`}</span> : null}
                  {messages.length === 0 ? <span>없음</span> : null}
                </span>
              </div>
              <div className={send.summaryRow}>
                <span>보낸 문자</span>
                <span className={send.summaryValue}>{`${detail.total_count}건`}</span>
              </div>
              <div className={send.summaryRow}>
                <span>실패 문자</span>
                <span className={send.summaryValue}>{`${detail.fail_count}건`}</span>
              </div>
            </div>

            {doneStudents < grouped.length ? (
              <div className={shared.chips} role="group" aria-label="학생 필터">
                {filters.map(([id, label, count]) => (
                  <FilterChip
                    key={id}
                    on={filter === id}
                    label={label}
                    count={count}
                    onClick={() => {
                      setFilter(id)
                      setShown(PAGE_SIZE)
                    }}
                  />
                ))}
              </div>
            ) : null}

            {visible.length === 0 ? <p className={kit.empty}>표시할 학생이 없어요.</p> : null}
            <ul className={styles.students}>
              {visible.map(([id, group]) => {
                const open = selectedId === id
                const resendable = group.messages.filter((m) => m.status === 'FAIL' && m.kakao_unavailable !== true)
                const guides = group.messages.filter((m) => guidanceText(m) || m.kakao_unavailable === true)
                const multiFail = group.messages.filter((m) => m.status === 'FAIL').length > 1
                return (
                  <li key={id} className={styles.student}>
                    <div className={styles.studentRow}>
                      <div className={styles.nameRow}>
                        <button type="button" className={styles.nameButton} aria-expanded={open} onClick={() => onSelect(id)}>
                          <MobileIcon name={open ? 'chevron-down-brand' : 'chevron-right-sub'} size={16} />
                          {group.name}
                        </button>
                        {resendable.length > 0 ? (
                          <MobileSmallButton
                            tone="soft"
                            compact
                            aria-label={`${group.name} 재발송`}
                            disabled={resending || !resendable.some(canResendMessage)}
                            onClick={() => onResendStudent(id)}
                          >
                            재발송
                          </MobileSmallButton>
                        ) : null}
                      </div>
                      <div className={styles.lines} onClick={() => onSelect(id)}>
                        {group.messages.map((m) => (
                          <div key={m.message_id} className={styles.line}>
                            <span className={styles.channel}>{channelLabel(m.phone_type)}</span>
                            <span className={styles.phone} data-fail={m.status === 'FAIL'}>
                              {m.phone || '번호 없음'}
                            </span>
                            <LineStatus message={m} />
                          </div>
                        ))}
                      </div>
                      {guides.length > 0 ? (
                        <div className={styles.guides}>
                          {guides.map((m) => (
                            <div key={m.message_id} className={styles.guide}>
                              <span>{`${multiFail ? `${channelLabel(m.phone_type)}: ` : ''}${guidanceText(m) ?? ''}`}</span>
                              {m.kakao_unavailable === true ? (
                                <MobileSmallButton tone="gray" compact onClick={() => void copy(m.message_body)}>
                                  복사
                                </MobileSmallButton>
                              ) : null}
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                    {open ? (
                      <div className={styles.messages}>
                        {group.messages.map((m) => (
                          <div key={m.message_id} className={styles.message}>
                            <div className={styles.messageCap}>
                              <span className={styles.messageTitle}>{previewTitle(m.phone_type)}</span>
                              <span className={styles.messageMeta}>{`${formatSent(detail.sent_at)} 발송, ${deliveryNote(m)}`}</span>
                            </div>
                            <p className={styles.messageBody}>{m.message_body}</p>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </li>
                )
              })}
            </ul>
            {hidden > 0 ? (
              <MobileTextButton muted onClick={() => setShown(filtered.length)}>
                {`${hidden}명 더 보기`}
                <MobileIcon name="chevron-down-muted" size={16} />
              </MobileTextButton>
            ) : null}
          </>
        )}
      </div>
    </div>
  )
}
