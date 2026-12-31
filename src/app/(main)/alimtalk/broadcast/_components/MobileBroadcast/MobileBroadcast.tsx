'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { MobileActions, MobileButton, MobileDialog, MobileIcon, MobileSheet } from '@/components/mobile/MobileUi'
import {
  MobileAppBar,
  MobileBadge,
  MobileCheck,
  MobileGrowText,
  MobileNotice,
  MobilePillButton,
  MobileProgress,
  MobileSearch,
  MobileTextButton,
} from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import * as send from '@/app/(main)/lesson/[id]/_components/MobileAlimtalk/MobileAlimtalk.css'
import * as common from '@/app/(main)/lesson/[id]/_components/MobileLessonDetail/MobileLessonDetail.css'
import { buildOptions } from '@/app/(main)/lesson/[id]/_components/CommonContent/CommonSuggestionPopover'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import { compareClassName } from '@/lib/compareClassName'
import type { BroadcastSchedule } from '@/services/alimtalk'
import type { Class } from '@/services/class'
import { hasSuggestionContent, type CommonSuggestionItem } from '@/types/commonSuggestion'
import {
  FilterChip,
  MobileAlimtalkHome,
  ScheduleFields,
  seoulNow,
} from '../../../_components/MobileAlimtalk/MobileAlimtalkShared'
import * as shared from '../../../_components/MobileAlimtalk/MobileAlimtalkShared.css'
import { useHideMobileChrome, useMobileSteps } from '../../../_components/MobileAlimtalk/useMobileSteps'
import {
  BROADCAST_BODY_CHAR_LIMIT,
  BROADCAST_CHAR_LIMIT,
  BROADCAST_NOTICE_LABEL,
  BROADCAST_NOTICE_MIDDLE,
  BROADCAST_NOTICE_TYPES,
  type BroadcastNoticeType,
} from '../../_lib/broadcastNotice'
import type { BroadcastRecipient } from '../BroadcastSendConfirm/BroadcastSendConfirm'
import MobileBroadcastConfirm from './MobileBroadcastConfirm'
import MobileSchedules from './MobileSchedules'
import * as styles from './MobileBroadcast.css'

const STEPS = [
  { label: '수신자 선택', tour: 'alimtalk-broadcast-recipients' },
  { label: '공지 작성', tour: 'alimtalk-broadcast-compose' },
  { label: '미리보기', tour: 'alimtalk-broadcast-preview' },
]

const HINTS: Record<BroadcastNoticeType, string> = {
  MAKEUP: '예: 내일 13시, 3층 강의실에서 보강합니다.',
  SCHEDULE: '예: 다음 주 수업은 토요일 오전 10시예요.',
  PREP: '예: 계산기와 필기구를 챙겨 주세요.',
  PROGRESS: '예: 수열은 3단원까지 진행했어요.',
}

const num = (n: number) => n.toLocaleString('ko-KR')

export interface MobileRecipientRow {
  id: number
  name: string
  classLabel: string
  checked: boolean
  disabled: boolean
  reason: string
  over: boolean
}

interface Props {
  mock: boolean
  /** 발송이나 예약이 끝날 때마다 늘어난다. */
  doneCount: number
  toParent: boolean
  toStudent: boolean
  onToggleParent: () => void
  onToggleStudent: () => void
  search: string
  onSearch: (value: string) => void
  classes: Class[]
  totalStudents: number
  classId: number | null
  className: string | null
  onClass: (id: number | null) => void
  rows: MobileRecipientRow[]
  selectableCount: number
  selectedCount: number
  selectedName: string
  allSelected: boolean
  onToggleAll: () => void
  onClearAll: () => void
  onToggle: (id: number) => void
  noticeType: BroadcastNoticeType
  onNoticeType: (type: BroadcastNoticeType) => void
  body: string
  onBody: (value: string) => void
  writtenCount: number
  suggestion: CommonSuggestionItem | null
  previewCount: number
  preview: { hasStudent: boolean; academy: string; teacher: string; name: string }
  recipients: { students: BroadcastRecipient[]; parents: BroadcastRecipient[] }
  blockReason: string
  onSend: () => void
  sending: boolean
  sendProgress: { sent: number; total: number } | null
  picking: boolean
  timeValue: string
  onTime: (value: string) => void
  onOpenPicker: () => void
  onClosePicker: () => void
  onSchedule: () => void
  scheduling: boolean
  schedules: BroadcastSchedule[]
  confirm: { scheduledAtLabel?: string; onConfirm: () => void; onClose: () => void } | null
  lengthNames: string[] | null
  onCloseLength: () => void
}

export default function MobileBroadcast(props: Props) {
  const { depth, forward, backTo, rootScroll } = useMobileSteps()
  const { screenAnchor } = useTutorial()
  const tourStep = STEPS.findIndex((step) => step.tour === screenAnchor)
  const step = tourStep >= 0 ? tourStep : depth - 1
  useHideMobileChrome(step >= 0)

  const seenDone = useRef(props.doneCount)
  useEffect(() => {
    if (seenDone.current === props.doneCount) return
    seenDone.current = props.doneCount
    props.onSearch('')
    props.onClass(null)
    backTo(0)
    // 발송·예약이 끝난 순간에만 처음 상태로 돌린다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.doneCount, backTo])

  const shown = useRef(step)
  useLayoutEffect(() => {
    if (shown.current === step) return
    shown.current = step
    window.scrollTo(0, step < 0 ? rootScroll.current : 0)
  }, [step, rootScroll])

  const { recipients, preview, noticeType } = props
  const body = props.body.trim()
  const bodyOver = props.writtenCount > BROADCAST_BODY_CHAR_LIMIT
  const totalOver = props.previewCount > BROADCAST_CHAR_LIMIT
  const busy = props.sending || props.scheduling
  const noChannel = !props.toParent && !props.toStudent
  const selectedHere = props.rows.filter((row) => row.checked).length
  const showClear = props.selectedCount > 0 && !(props.allSelected && selectedHere === props.selectedCount)

  if (step < 0) {
    return (
      <MobileAlimtalkHome active="broadcast">
        {props.mock ? (
          <MobileNotice tone="warning">현재 모의 전송(mock) 모드입니다. 실제 카카오 알림톡은 발송되지 않아요.</MobileNotice>
        ) : null}
        {props.selectedCount > 0 ? (
          <MobileNotice tone="brand">
            {props.selectedCount === 1
              ? `${props.selectedName} 학생이 선택되어 있어요. 보낼 공지를 골라 주세요.`
              : `학생 ${props.selectedCount}명이 선택되어 있어요. 보낼 공지를 골라 주세요.`}
          </MobileNotice>
        ) : null}
        <h2 className={shared.heading}>어떤 공지를 보낼까요?</h2>
        <div className={styles.cards}>
          {BROADCAST_NOTICE_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              className={styles.card}
              onClick={() => {
                props.onNoticeType(type)
                forward()
              }}
            >
              <span className={styles.cardCopy}>
                <span className={styles.cardTitle}>{BROADCAST_NOTICE_LABEL[type]}</span>
                <span className={styles.cardText}>{HINTS[type]}</span>
              </span>
              <MobileIcon name="chevron-right-24" size={24} />
            </button>
          ))}
        </div>
        <MobileSchedules broadcasts={props.schedules} />
      </MobileAlimtalkHome>
    )
  }

  const back = () => backTo(step)
  const stepper = (
    <ol className={step === 0 ? styles.stepsWide : styles.steps} aria-label="공지 보내기 단계">
      {STEPS.map((item, index) => (
        <li key={item.tour} className={styles.stepItem}>
          <button
            type="button"
            className={styles.step}
            data-state={index < step ? 'done' : index === step ? 'now' : 'next'}
            aria-current={index === step ? 'step' : undefined}
            disabled={index >= step}
            onClick={() => backTo(index + 1)}
          >
            {item.label}
          </button>
          {index < STEPS.length - 1 ? (
            <MobileIcon
              name={step === 0 ? 'chevron-right-sub' : index === step ? 'chevron-right-brand' : 'menu-chevron'}
              size={16}
            />
          ) : null}
        </li>
      ))}
    </ol>
  )

  const options =
    step === 1 && !body && props.suggestion && hasSuggestionContent(props.suggestion)
      ? buildOptions(props.suggestion, props.onBody, props.onBody)
      : []
  const total = recipients.students.length + recipients.parents.length

  return (
    <div className={`${kit.page} ${shared.screen}`}>
      <MobileAppBar title="공지 보내기" backIcon="back-narrow" onBack={back} />
      <div className={styles.flow} data-fill={step === 2}>
        {step === 0 ? (
          <>
            {stepper}
            <div className={styles.head}>
              <h2 className={styles.headTitle}>수신자 선택</h2>
              <div className={styles.clearAll}>
                {showClear ? (
                  <MobileTextButton muted onClick={props.onClearAll}>
                    선택 모두 해제
                  </MobileTextButton>
                ) : null}
                <MobileBadge tone="brand">{`${props.selectedCount}명 선택`}</MobileBadge>
              </div>
            </div>
          </>
        ) : (
          <div className={styles.head}>
            <h2 className={styles.headTitle}>{STEPS[step].label}</h2>
            {stepper}
          </div>
        )}

        {step === 0 ? (
          <div className={styles.stack}>
            <div className={send.who} data-tour={STEPS[0].tour}>
              <p className={kit.groupLabel}>누구에게 보낼까요?</p>
              <p className={noChannel ? kit.error : send.faint}>
                {noChannel ? '학부모 또는 학생 중 받을 대상을 골라 주세요.' : '둘 다 선택하면 학부모와 학생 모두에게 보내요.'}
              </p>
              <div className={send.segments} role="group" aria-label="수신 대상">
                <button type="button" className={send.segment} aria-pressed={props.toParent} onClick={props.onToggleParent}>
                  학부모
                </button>
                <button type="button" className={send.segment} aria-pressed={props.toStudent} onClick={props.onToggleStudent}>
                  학생
                </button>
              </div>
            </div>
            <div className={styles.people}>
              <MobileSearch value={props.search} onChange={props.onSearch} placeholder="학생 이름, 반 이름 검색" />
              <div className={shared.chips} role="group" aria-label="반 필터">
                <FilterChip on={props.classId == null} label="전체" count={props.totalStudents} onClick={() => props.onClass(null)} />
                {[...props.classes]
                  .sort((a, b) => compareClassName(a.name, b.name))
                  .map((c) => (
                    <FilterChip
                      key={c.id}
                      on={props.classId === c.id}
                      label={c.name}
                      count={c.student_count}
                      onClick={() => props.onClass(props.classId === c.id ? null : c.id)}
                    />
                  ))}
              </div>
              <div className={styles.tools}>
                <div className={styles.toolRow}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={props.allSelected}
                    className={styles.selectAll}
                    disabled={props.selectableCount === 0}
                    onClick={props.onToggleAll}
                  >
                    <MobileCheck on={props.allSelected} />
                    <span className={styles.selectAllText}>
                      {props.className ? `${props.className} 전체 선택` : '표시된 학생 전체 선택'}
                    </span>
                  </button>
                  <span className={styles.caption}>{`표시 ${props.rows.length}명, 선택 가능 ${props.selectableCount}명`}</span>
                </div>
              </div>
              {props.rows.length === 0 ? (
                <p className={kit.empty}>조건에 맞는 학생이 없어요.</p>
              ) : (
                <ul className={styles.list}>
                  {props.rows.map((row) => (
                    <li key={row.id} className={styles.item}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={row.checked}
                        disabled={row.disabled}
                        className={styles.recipient}
                        onClick={() => props.onToggle(row.id)}
                      >
                        {row.disabled ? <span className={send.checkOff} aria-hidden /> : <MobileCheck on={row.checked} />}
                        <span className={styles.who}>
                          <span className={styles.name}>{row.name}</span>
                          {row.reason ? <span className={styles.reason}>{row.reason.replace(' · ', ', ')}</span> : null}
                        </span>
                        {row.over ? (
                          <span className={styles.classLabel} data-over="true">
                            1,000자 초과
                          </span>
                        ) : row.classLabel ? (
                          <span className={styles.classLabel}>{row.classLabel}</span>
                        ) : null}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ) : null}

        {step === 1 ? (
          <div className={styles.stack}>
            <div className={styles.panel} data-tour={STEPS[1].tour}>
              <p className={kit.groupLabel}>공지 종류</p>
              <p className={styles.caption}>
                카카오에서 미리 승인된 문구만 보낼 수 있어서, 종류를 고른 뒤 안내사항만 적으면 돼요.
              </p>
              <div className={kit.group} role="radiogroup" aria-label="공지 종류">
                {BROADCAST_NOTICE_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    role="radio"
                    aria-checked={type === noticeType}
                    className={styles.kind}
                    onClick={() => props.onNoticeType(type)}
                  >
                    <span className={styles.radio} aria-hidden />
                    <span className={styles.cardCopy}>
                      <span className={styles.kindTitle}>{BROADCAST_NOTICE_LABEL[type]}</span>
                      <span className={styles.caption}>{HINTS[type]}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.panel}>
              <p className={kit.groupLabel}>안내사항</p>
              <MobileGrowText
                className={send.feedback}
                value={props.body}
                placeholder={HINTS[noticeType]}
                aria-label="안내사항"
                onChange={(event) => props.onBody(event.target.value)}
              />
              <p className={styles.counter} data-over={bodyOver}>
                {`${num(props.writtenCount)} / ${num(BROADCAST_BODY_CHAR_LIMIT)}자`}
              </p>
              {options.length > 0 ? (
                <div className={common.suggestions} role="group" aria-label="빠른 입력 제안">
                  <p className={common.suggestionTitle}>빠른 입력 · 누르면 바로 채워져요</p>
                  {options.map((option) => (
                    <button key={option.id} type="button" className={common.suggestion} onClick={option.onApply}>
                      <span className={common.suggestionMeta}>
                        {option.kindLabel ? (
                          <span className={common.suggestionKind}>
                            {option.showAiAssistant ? `AI 조교 · ${option.kindLabel}` : option.kindLabel}
                          </span>
                        ) : null}
                        {option.meta ? <span>{option.meta}</span> : null}
                      </span>
                      <span className={common.suggestionText}>{option.preview}</span>
                      {option.subPreview ? <span className={common.suggestionSub}>{option.subPreview}</span> : null}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className={styles.stack} data-fill="true">
            <div className={send.summary}>
              <div className={send.summaryRow}>
                <span>받는 사람</span>
                <span className={send.summaryValue}>
                  {recipients.parents.length > 0 ? <span>{`학부모 ${recipients.parents.length}명`}</span> : null}
                  {recipients.students.length > 0 ? <span>{`학생 ${recipients.students.length}명`}</span> : null}
                  {total === 0 ? <span>없음</span> : null}
                </span>
              </div>
              <div className={send.summaryRow}>
                <span>보낼 문자</span>
                <span className={send.summaryValue}>{`${total}통`}</span>
              </div>
            </div>
            <div className={styles.kakao}>
              <div className={styles.kakaoHead}>
                <p className={styles.caption}>실제로 받는 예시 모습이에요. 파란 글씨는 채워진 정보예요.</p>
                <p className={styles.kakaoCount} data-over={totalOver}>
                  {`전체 ${num(props.previewCount)} / 1,000자`}
                </p>
              </div>
              <div className={send.message} data-tour={STEPS[2].tour}>
                <div className={send.sender}>
                  <img src="/mobile/kakao-icon.png" alt="" width={36} height={36} className={send.logo} />
                  클랫 수업 알림
                </div>
                <div className={send.bubble}>
                  <div className={send.arrive}>알림톡 공지 도착</div>
                  <div className={styles.bubbleBody}>
                    <p className={send.bubbleText}>
                      {'안녕하세요. '}
                      {preview.hasStudent && !preview.academy ? null : (
                        <>
                          <span className={styles.filled}>{preview.academy || '{학원명}'}</span>{' '}
                        </>
                      )}
                      <span className={styles.filled}>{preview.teacher || '{강사명}'}</span>
                      {'입니다.\n'}
                      <span className={styles.filled}>{preview.name || '{학생이름}'}</span>
                      {` 학생의 ${BROADCAST_NOTICE_MIDDLE[noticeType]}입니다.\n\n`}
                      <span className={styles.filled}>{body || '{안내사항}'}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <div className={styles.footer} data-clear={step === 2}>
        {step === 1 && bodyOver ? <p className={styles.footerNote}>{props.blockReason}</p> : null}
        {step === 2 && props.blockReason && tourStep < 0 ? <p className={styles.footerNote}>{props.blockReason}</p> : null}
        <div className={kit.glassPanel}>
          {step === 0 ? (
            <>
              <span className={styles.footerCount}>{`${props.selectedCount}명 선택`}</span>
              <MobilePillButton primary disabled={props.selectedCount === 0} onClick={forward}>
                다음
              </MobilePillButton>
            </>
          ) : null}
          {step === 1 ? (
            <>
              <MobilePillButton onClick={back}>이전</MobilePillButton>
              <MobilePillButton primary disabled={!body || bodyOver} onClick={forward}>
                다음
              </MobilePillButton>
            </>
          ) : null}
          {step === 2 ? (
            <div className={styles.footerButtons}>
              <MobilePillButton disabled={busy} onClick={back}>
                이전
              </MobilePillButton>
              <MobilePillButton data-schedule="true" disabled={busy || Boolean(props.blockReason)} onClick={props.onOpenPicker}>
                예약
              </MobilePillButton>
              <MobilePillButton primary disabled={busy || Boolean(props.blockReason)} onClick={props.onSend}>
                {props.sending ? '보내는 중…' : `${props.selectedCount}명에게 보내기`}
              </MobilePillButton>
            </div>
          ) : null}
        </div>
      </div>

      <MobileSheet
        open={props.picking}
        onClose={props.onClosePicker}
        label="문자 예약"
        title="문자 예약"
        subtitle="한국 시간 기준으로 예약해요."
        footer={
          <MobileActions>
            <MobileButton tone="gray" onClick={props.onClosePicker}>
              취소
            </MobileButton>
            <MobileButton
              disabled={busy || !props.timeValue || props.timeValue < seoulNow() || Boolean(props.blockReason)}
              onClick={props.onSchedule}
            >
              {props.scheduling ? '예약하는 중…' : '이 시각에 예약'}
            </MobileButton>
          </MobileActions>
        }
      >
        <ScheduleFields value={props.timeValue} onChange={props.onTime} />
      </MobileSheet>

      {props.confirm ? (
        <MobileBroadcastConfirm
          noticeLabel={BROADCAST_NOTICE_LABEL[noticeType]}
          scheduledAtLabel={props.confirm.scheduledAtLabel}
          students={recipients.students}
          parents={recipients.parents}
          onClose={props.confirm.onClose}
          onConfirm={props.confirm.onConfirm}
        />
      ) : null}

      <MobileDialog
        open={props.lengthNames != null}
        centered
        title="1000자를 넘어가는 문자가 있어요"
        cancelLabel={null}
        confirmLabel="확인"
        onClose={props.onCloseLength}
        onConfirm={props.onCloseLength}
      >
        {props.lengthNames?.length ? <MobileNotice>{props.lengthNames.join(', ')}</MobileNotice> : null}
      </MobileDialog>

      {props.sending
        ? createPortal(
            <div className={styles.sending} role="status" aria-live="polite">
              <div className={send.sendingCard}>
                <p className={send.sendingTitle}>
                  {props.sendProgress ? `보내는 중 ${props.sendProgress.sent}/${props.sendProgress.total}` : '보내는 중…'}
                </p>
                {props.sendProgress?.total ? (
                  <MobileProgress percent={(props.sendProgress.sent / props.sendProgress.total) * 100} />
                ) : null}
                <p className={send.sub}>알림톡을 발송하고 있어요. 잠시만 기다려 주세요.</p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
