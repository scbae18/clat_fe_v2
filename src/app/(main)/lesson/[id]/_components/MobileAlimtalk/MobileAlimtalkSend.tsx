'use client'

import { useEffect, useState } from 'react'
import { MobileActions, MobileButton, MobileDialog, MobileIcon, MobileSheet, useMobileLayer } from '@/components/mobile/MobileUi'
import {
  MobileAppBar,
  MobileCheck,
  MobileNotice,
  MobileOption,
  MobilePillButton,
  MobileProgress,
  MobileSearch,
  MobileSmallButton,
  MobileTextButton,
} from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import { hangulIncludes } from '@/lib/hangulSearch'
import {
  LESSON_ALIMTALK_CTA_LABEL,
  LESSON_ALIMTALK_FRAME_FOOTER,
  stripParentDashboardPreviewLine,
} from '@/lib/lessonAlimtalkFrame'
import {
  lessonService,
  type LessonPreviewRow,
  type ParentPreviewResult,
  type ParentPreviewStatusItem,
  type SendCheckIssue,
} from '@/services/lesson'
import ScheduleDateField from '../AlimtalkSendModal/ScheduleDateField'
import ScheduleTimeField from '../AlimtalkSendModal/ScheduleTimeField'
import MobileDashboardEditor from './MobileDashboardEditor'
import * as styles from './MobileAlimtalk.css'

type Tab = 'recipients' | 'message' | 'dashboard'
const TABS: Array<{ id: Tab; label: string; tour?: string }> = [
  { id: 'recipients', label: '수신 대상' },
  { id: 'message', label: '알림톡 미리보기', tour: 'alimtalk-message-tab' },
  { id: 'dashboard', label: '대시보드', tour: 'alimtalk-dashboard-tab' },
]
const EDITOR_ANCHORS = ['alimtalk-feedback', 'alimtalk-incomplete', 'alimtalk-recent']

function statusOf(item: ParentPreviewStatusItem | undefined, tracked: boolean) {
  if (!item || item.unwritten) return null
  if (item.stale) return { label: '다시 만들기', tone: 'warning' }
  if (item.status === 'ready') return { label: '작성 완료', tone: 'success' }
  if (item.status === 'failed') return { label: '실패', tone: 'error' }
  return tracked ? { label: '작성 중', tone: 'warning' } : null
}

function Phone({ label, value, used }: { label: string; value: string; used: boolean }) {
  return (
    <span className={styles.phoneLine}>
      <span>{label}</span>
      {value !== '-' ? (
        <span>{value}</span>
      ) : (
        <span className={used ? styles.phoneMissing : undefined}>{used ? '번호 없음 · 제외돼요' : '번호 없음'}</span>
      )}
    </span>
  )
}

function Bubble({ audience, header, body, missing }: { audience: string; header: string; body: string; missing: string | null }) {
  return (
    <div className={styles.message}>
      <div className={styles.sender}>
        <img src="/mobile/kakao-icon.png" alt="" width={36} height={36} className={styles.logo} />
        {`클랫 수업 알림 (${audience})`}
      </div>
      <div className={styles.bubble}>
        <div className={styles.arrive}>알림톡 도착</div>
        <div className={styles.bubbleBody}>
          {missing ? (
            <p className={styles.bubbleText}>{missing}</p>
          ) : (
            <>
              <p className={styles.bubbleText}>{header}</p>
              <p className={styles.bubbleText}>{body.trim() ? body : '—'}</p>
              <p className={styles.bubbleText}>{LESSON_ALIMTALK_FRAME_FOOTER}</p>
              <div className={styles.cta}>{LESSON_ALIMTALK_CTA_LABEL}</div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

interface Props {
  lessonId: number
  rows: LessonPreviewRow[]
  loading: boolean
  selected: Set<number>
  focused: LessonPreviewRow | undefined
  onFocus: (id: number) => void
  onPreviewTab: (tab: 'message' | 'dashboard') => void
  selectable: (row: LessonPreviewRow) => boolean
  studentPhone: (row: LessonPreviewRow) => string
  parentPhone: (row: LessonPreviewRow) => string
  allSelected: boolean
  canSelectAll: boolean
  onToggleAll: () => void
  onToggle: (id: number) => void
  toParent: boolean
  toStudent: boolean
  onToggleParent: () => void
  onToggleStudent: () => void
  parentCount: number
  studentCount: number
  frameHeader: string
  checks: SendCheckIssue[]
  resendNotice: string | null
  onSettings: () => void
  aiStatus: Record<number, ParentPreviewStatusItem>
  tracked: Set<number>
  preview: ParentPreviewResult | null
  previewLoading: boolean
  regenerating: boolean
  onRegenerate: () => void
  onSaved: (preview: ParentPreviewResult) => void
  scheduleLabel: string | null
  scheduleDisabled: boolean
  onSchedule: () => void
  picker: {
    value: string
    now: string
    busy: boolean
    disabled: boolean
    onDate: (date: string) => void
    onTime: (time: string) => void
    onConfirm: () => void
    onClose: () => void
  } | null
  sendDisabled: boolean
  onSend: () => void
  sending: boolean
  sendProgress: { sent: number; total: number } | null
  onClose: () => void
  lengthErrors: string[] | null
  onCloseLength: () => void
}

export default function MobileAlimtalkSend(props: Props) {
  const { lessonId, rows, focused, picker, onFocus, onPreviewTab } = props
  const tour = useTutorial()
  const tourAnchor = tour.status === 'in_progress' && !tour.hidden ? tour.anchor : null
  const [tab, setTab] = useState<Tab>('recipients')
  const [editing, setEditing] = useState(false)
  const [seen, setSeen] = useState<Set<number>>(new Set())
  const [query, setQuery] = useState('')
  const [checksOpen, setChecksOpen] = useState(false)
  const [picking, setPicking] = useState(false)
  const [known, setKnown] = useState<Record<number, ParentPreviewStatusItem>>({})

  const layerRef = useMobileLayer(true, () => {
    if (editing) setEditing(false)
    else props.onClose()
  })

  const show = (next: Tab) => {
    setTab(next)
    setEditing(false)
    if (next === 'message' && !focused && rows[0]) onFocus(rows[0].student_id)
  }
  const edit = (id: number) => {
    setTab('dashboard')
    onFocus(id)
    setEditing(true)
    setSeen((prev) => new Set(prev).add(id))
  }

  useEffect(() => {
    onPreviewTab(editing ? 'dashboard' : 'message')
  }, [editing, onPreviewTab])

  useEffect(() => {
    if (!tourAnchor) return
    if (tourAnchor === 'alimtalk-message-tab' || tourAnchor === 'alimtalk-dashboard-tab') show('message')
    else if (EDITOR_ANCHORS.includes(tourAnchor)) {
      const id = focused?.student_id ?? rows[0]?.student_id
      if (id != null && !editing) edit(id)
    } else if (tourAnchor === 'alimtalk-send-open') setEditing(false)
    // 투어 단계가 바뀔 때만 화면을 옮긴다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourAnchor, rows.length])

  useEffect(() => {
    if (tab !== 'dashboard' || editing || rows.length === 0) return
    let cancelled = false
    lessonService
      .getParentPreviewStatus(lessonId, rows.map((row) => row.student_id))
      .then((res) => {
        if (!cancelled) setKnown(Object.fromEntries(res.items.map((item) => [item.student_id, item])))
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [tab, editing, lessonId, rows])

  const empty = props.loading
    ? '불러오는 중…'
    : rows.length === 0
      ? '미리보기할 학생이 없어요. 수업을 저장했는지 확인해 주세요.'
      : null
  const visible = rows.filter((row) => hangulIncludes(row.student_name, query.trim()))
  const index = focused ? rows.findIndex((row) => row.student_id === focused.student_id) : -1
  const next = index >= 0 ? rows[index + 1] : undefined

  const checks =
    props.checks.length > 0 ? (
      <MobileNotice>
        <button type="button" className={styles.checksToggle} aria-expanded={checksOpen} onClick={() => setChecksOpen((v) => !v)}>
          {`미확인 항목 ${props.checks.length}개`}
          <MobileIcon name="chevron-down" size={16} className={checksOpen ? styles.flip : undefined} />
        </button>
        {checksOpen ? (
          <ul className={styles.checkList}>
            {props.checks.map((issue, i) => (
              <li key={`${issue.code}-${i}`}>
                <button
                  type="button"
                  className={styles.checkItem}
                  onClick={() => {
                    if (issue.student_id == null) return
                    if (issue.code === 'FEEDBACK_EMPTY') edit(issue.student_id)
                    else {
                      onFocus(issue.student_id)
                      setTab('message')
                    }
                  }}
                >
                  {issue.text}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </MobileNotice>
    ) : null

  return (
    <div ref={layerRef} className={styles.screen} role="dialog" aria-modal="true" aria-label="알림톡 보내기" tabIndex={-1}>
      {editing && focused ? (
        <MobileDashboardEditor
          key={focused.student_id}
          lessonId={lessonId}
          studentId={focused.student_id}
          studentName={focused.student_name}
          preview={props.preview}
          loading={props.previewLoading || (props.preview != null && props.preview.student_id !== focused.student_id)}
          regenerating={props.regenerating}
          seen={seen.size}
          total={rows.length}
          hasNext={next != null}
          onRegenerate={props.onRegenerate}
          onSaved={props.onSaved}
          onBack={() => setEditing(false)}
          onNext={() => (next ? edit(next.student_id) : setEditing(false))}
        />
      ) : (
        <>
          <MobileAppBar title="알림톡 보내기" onBack={props.onClose} />
          <div key={tab} className={styles.scroll} data-note={props.resendNotice != null}>
            <div className={styles.tabs} role="tablist" aria-label="알림톡 보내기">
              {TABS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === item.id}
                  className={styles.tab}
                  data-tour={item.tour}
                  onClick={() => {
                    if (item.id === 'dashboard' && tourAnchor === 'alimtalk-dashboard-tab' && (focused ?? rows[0])) {
                      edit((focused ?? rows[0]).student_id)
                    } else show(item.id)
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {tab !== 'dashboard' && (checks || props.scheduleLabel) ? (
              <div className={styles.notices}>
                {props.scheduleLabel ? (
                  <MobileNotice tone="brand" title={`${props.scheduleLabel}에 예약되어 있어요`} />
                ) : null}
                {checks}
              </div>
            ) : null}

            {tab === 'recipients' ? (
              <>
                <div className={styles.who}>
                  <p className={kit.groupLabel}>누구에게 보낼까요?</p>
                  <p className={styles.faint}>
                    {props.toParent || props.toStudent
                      ? '둘 다 선택하면 학부모와 학생 모두에게 보내요.'
                      : '학부모 또는 학생 중 받을 대상을 골라 주세요.'}
                  </p>
                  <div className={styles.segments} role="group" aria-label="수신 대상">
                    <button type="button" className={styles.segment} aria-pressed={props.toParent} onClick={props.onToggleParent}>
                      학부모
                    </button>
                    <button type="button" className={styles.segment} aria-pressed={props.toStudent} onClick={props.onToggleStudent}>
                      학생
                    </button>
                  </div>
                </div>
                <div className={styles.block}>
                  <MobileSearch value={query} onChange={setQuery} placeholder="학생 이름 검색" />
                  {empty ? (
                    <p className={kit.empty}>{empty}</p>
                  ) : (
                    <>
                      <div className={styles.listHead}>
                        <span className={styles.sub}>{props.selected.size}명 선택</span>
                        <MobileTextButton disabled={!props.canSelectAll} onClick={props.onToggleAll}>
                          {props.allSelected ? '전체 해제' : '전체 선택'}
                        </MobileTextButton>
                      </div>
                      {visible.length === 0 ? <p className={kit.empty}>검색 결과가 없어요.</p> : null}
                      <ul className={styles.list}>
                        {visible.map((row) => {
                          const enabled = props.selectable(row)
                          const on = props.selected.has(row.student_id)
                          return (
                            <li key={row.student_id}>
                              <button
                                type="button"
                                role="checkbox"
                                aria-checked={on}
                                disabled={!enabled}
                                className={styles.recipient}
                                onClick={() => props.onToggle(row.student_id)}
                              >
                                <span className={styles.checkSlot}>
                                  {enabled ? <MobileCheck on={on} /> : <span className={styles.checkOff} />}
                                </span>
                                <span className={styles.recipientCopy}>
                                  <span className={styles.name}>{row.student_name}</span>
                                  <span className={styles.phones}>
                                    <Phone label="학생" value={props.studentPhone(row)} used={props.toStudent} />
                                    <Phone label="학부모" value={props.parentPhone(row)} used={props.toParent} />
                                    {row.locked ? <span>잠긴 학생은 보낼 수 없어요.</span> : null}
                                  </span>
                                </span>
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </>
                  )}
                </div>
              </>
            ) : null}

            {tab === 'message' ? (
              <>
                <div className={styles.summary}>
                  <div className={styles.summaryRow}>
                    받는 사람
                    <span className={styles.summaryValue}>
                      {props.toParent ? <span>학부모 {props.parentCount}명</span> : null}
                      {props.toStudent ? <span>학생 {props.studentCount}명</span> : null}
                      {!props.toParent && !props.toStudent ? <span>없음</span> : null}
                    </span>
                  </div>
                  <div className={styles.summaryRow}>
                    보낼 문자
                    <span className={styles.summaryValue}>{props.parentCount + props.studentCount}통</span>
                  </div>
                  <div className={styles.summaryActions}>
                    {focused ? (
                      <button
                        type="button"
                        className={styles.picker}
                        aria-haspopup="dialog"
                        aria-label={`미리볼 학생 선택, 현재 ${focused.student_name}`}
                        onClick={() => setPicking(true)}
                      >
                        <span className={styles.pickerText}>{focused.student_name}</span>
                        <MobileIcon name="chevron-down" size={16} />
                      </button>
                    ) : (
                      <span />
                    )}
                    <MobileSmallButton tone="soft" compact onClick={props.onSettings}>
                      문자 설정
                    </MobileSmallButton>
                  </div>
                </div>
                {empty || !focused ? (
                  <p className={kit.empty}>{empty ?? '미리볼 학생을 골라 주세요.'}</p>
                ) : (
                  <div className={styles.kakao}>
                    <p className={styles.caption}>
                      {props.toParent || props.toStudent
                        ? '카카오톡으로 발송되는 문자 예시예요.'
                        : '학부모 또는 학생 중 받을 대상을 골라 주세요.'}
                    </p>
                    <div className={styles.bubbles}>
                      {props.toParent ? (
                        <Bubble
                          audience="학부모"
                          header={props.frameHeader}
                          body={stripParentDashboardPreviewLine(focused.message_for_parent || '')}
                          missing={props.parentPhone(focused) !== '-' ? null : '학부모 연락처가 없어 이 채널로는 발송되지 않아요.'}
                        />
                      ) : null}
                      {props.toStudent ? (
                        <Bubble
                          audience="학생"
                          header={props.frameHeader}
                          body={focused.message || ''}
                          missing={props.studentPhone(focused) !== '-' ? null : '학생 연락처가 없어 이 채널로는 발송되지 않아요.'}
                        />
                      ) : null}
                    </div>
                  </div>
                )}
              </>
            ) : null}

            {tab === 'dashboard' ? (
              <div className={styles.dashList}>
                <p className={styles.caption}>학생을 고르면 그 학생의 대시보드를 수정하고 미리볼 수 있어요.</p>
                {empty ? <p className={kit.empty}>{empty}</p> : null}
                <ul className={styles.list}>
                  {rows.map((row) => {
                    const tracked = props.tracked.has(row.student_id)
                    const live = props.aiStatus[row.student_id]
                    const status = statusOf((tracked ? live : undefined) ?? known[row.student_id], tracked)
                    return (
                      <li key={row.student_id}>
                        <button type="button" className={styles.dashRow} onClick={() => edit(row.student_id)}>
                          <span className={`${styles.name} ${styles.grow}`}>{row.student_name}</span>
                          {status ? (
                            <span className={styles.status} data-tone={status.tone}>
                              {status.tone === 'success' ? <MobileIcon name="dot-ready" size={8} /> : null}
                              {status.label}
                            </span>
                          ) : null}
                          <MobileIcon name="chevron-right-muted" size={16} />
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ) : null}
          </div>
          <div className={styles.footer}>
            {props.resendNotice ? <p className={styles.footerNote}>{props.resendNotice}</p> : null}
            <div className={kit.glassPanel}>
              <div className={styles.footerButtons}>
                <MobilePillButton onClick={props.onClose}>취소</MobilePillButton>
                <MobilePillButton data-schedule="true" disabled={props.scheduleDisabled} onClick={props.onSchedule}>
                  {props.scheduleLabel ? '예약 취소' : '문자 예약'}
                </MobilePillButton>
                <MobilePillButton primary disabled={props.sendDisabled} onClick={props.onSend} data-tour="alimtalk-send-open">
                  {props.sending
                    ? '보내는 중…'
                    : props.resendNotice
                      ? `${props.selected.size}명 다시 보내기`
                      : `${props.selected.size}명에게 보내기`}
                </MobilePillButton>
              </div>
            </div>
          </div>
        </>
      )}

      {props.sending ? (
        <div className={styles.sending} role="status" aria-live="polite">
          <div className={styles.sendingCard}>
            <p className={styles.sendingTitle}>
              {props.sendProgress ? `보내는 중 ${props.sendProgress.sent}/${props.sendProgress.total}` : '보내는 중…'}
            </p>
            {props.sendProgress?.total ? (
              <MobileProgress percent={(props.sendProgress.sent / props.sendProgress.total) * 100} />
            ) : null}
            <p className={styles.sub}>알림톡을 발송하고 있어요. 잠시만 기다려 주세요.</p>
          </div>
        </div>
      ) : null}

      <MobileSheet open={picking} onClose={() => setPicking(false)} label="미리볼 학생" title="미리볼 학생">
        <div className={kit.optionList} role="radiogroup" aria-label="미리볼 학생">
          {rows.map((row) => (
            <MobileOption
              key={row.student_id}
              on={row.student_id === focused?.student_id}
              name={row.student_name}
              onSelect={() => {
                onFocus(row.student_id)
                setPicking(false)
              }}
            />
          ))}
        </div>
      </MobileSheet>

      {picker ? (
        <MobileSheet
          open
          onClose={picker.onClose}
          label="문자 예약"
          title="문자 예약"
          subtitle="한국 시간 기준으로 예약해요."
          footer={
            <MobileActions>
              <MobileButton tone="gray" onClick={picker.onClose}>
                취소
              </MobileButton>
              <MobileButton disabled={picker.disabled} onClick={picker.onConfirm}>
                {picker.busy ? '예약하는 중…' : '이 시각에 예약'}
              </MobileButton>
            </MobileActions>
          }
        >
          <div className={kit.field}>
            <span className={kit.fieldLabel}>날짜</span>
            <ScheduleDateField
              value={picker.value.slice(0, 10)}
              minDate={picker.now.slice(0, 10)}
              buttonClassName={styles.dateField}
              onChange={picker.onDate}
            />
          </div>
          <div className={`${kit.field} ${styles.timeField}`}>
            <span className={kit.fieldLabel}>시각</span>
            <ScheduleTimeField
              value={picker.value.slice(11, 16)}
              nowTime={picker.now.slice(11, 16)}
              minTime={picker.value.slice(0, 10) === picker.now.slice(0, 10) ? picker.now.slice(11, 16) : undefined}
              onChange={picker.onTime}
            />
          </div>
        </MobileSheet>
      ) : null}

      <MobileDialog
        open={props.lengthErrors != null}
        centered
        title="글자수가 초과되었어요"
        cancelLabel={null}
        confirmLabel="확인"
        onClose={props.onCloseLength}
        onConfirm={props.onCloseLength}
      >
        {props.lengthErrors?.length ? <MobileNotice>{props.lengthErrors.join('\n')}</MobileNotice> : null}
      </MobileDialog>
    </div>
  )
}
