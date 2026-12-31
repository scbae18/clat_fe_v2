'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { MobileDialog, MobileIcon, ProfileAvatarButton } from '@/components/mobile/MobileUi'
import { MobileAppBar, MobileCheck, MobileSmallButton, MobileTextButton } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import { SENSITIVE_INFO_NOTICE } from '@/components/legal/SensitiveInfoNotice'
import AddStudentFormModal from '@/components/student/AddStudentFormModal/AddStudentFormModal'
import { Heading, Tabs } from '@/app/(main)/management/_components/MobileManagement/MobileManagementShared'
import { actions } from '@/app/(main)/management/_components/MobileManagement/MobileManagement.css'
import { FilterChip } from '@/app/(main)/alimtalk/_components/MobileAlimtalk/MobileAlimtalkShared'
import { MANUAL_TEXT_LABEL, formatSent, maskPhone, messageStatusLabel, needsManualTextOnly } from '@/app/(main)/alimtalk/history/_lib/historyShared'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import { formatLessonDateKo } from '@/lib/formatLessonDate'
import { incompleteItemKey } from '@/lib/incompleteItem'
import { listParentPhones } from '@/lib/parentPhones'
import type { AlimtalkHistoryRow, LessonHistoryRow, StudentAlimtalkMessage } from '@/services/studentDashboard'
import { useToastStore } from '@/stores/toastStore'
import type { IncompleteItem, StudentDetail } from '@/types/student'
import type { useStudentDashboard } from '../../_hooks/useStudentDashboard'
import { MSG, PERIODS, formatScoreNum, type MainTab } from '../../_lib/studentDashboardShared'
import MobileScoreChart from './MobileScoreChart'
import * as styles from './MobileStudent.css'

type Dash = ReturnType<typeof useStudentDashboard>
type Tone = 'brand' | 'success' | 'warning' | 'error' | undefined

const TABS: Array<{ id: MainTab; label: string }> = [
  { id: 'scores', label: MSG.tabScores },
  { id: 'lessons', label: MSG.tabLessons },
  { id: 'alimtalk', label: MSG.tabAlim },
]
const MEMO_HINT = '선생님만 볼 수 있어요. 학부모와 학생에게는 보이지 않아요.'

function Memo({ memo, locked, onSave }: { memo: string; locked: boolean; onSave: (memo: string) => Promise<void> }) {
  const [value, setValue] = useState(memo)
  const [status, setStatus] = useState('')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pending = useRef<(() => void) | null>(null)

  useEffect(() => {
    // 저장하는 동안 더 입력한 글자는 덮어쓰지 않는다.
    if (!pending.current) setValue(memo)
  }, [memo])

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
      pending.current?.()
    },
    [],
  )

  const change = (next: string) => {
    setValue(next)
    if (timer.current) clearTimeout(timer.current)
    const save = () => {
      pending.current = null
      onSave(next).then(
        () => setStatus(MSG.memoSaved),
        () => setStatus(MSG.memoSaveFail),
      )
    }
    pending.current = save
    timer.current = setTimeout(save, 800)
  }

  return (
    <section className={styles.panel} data-gap="sm">
      <Heading title={MSG.memoTitle} />
      <p
        className={styles.caption}
        aria-live="polite"
        data-tone={status === MSG.memoSaved ? 'success' : status === MSG.memoSaveFail ? 'error' : undefined}
      >
        {locked ? '잠긴 학생의 메모는 바꿀 수 없습니다.' : status || MEMO_HINT}
      </p>
      <textarea
        className={styles.memo}
        aria-label={MSG.memoTitle}
        value={value}
        placeholder={MSG.memoPlaceholder}
        readOnly={locked}
        onChange={(event) => change(event.target.value)}
      />
      <p className={styles.caption}>{SENSITIVE_INFO_NOTICE}</p>
    </section>
  )
}

function Metric({ label, value, unit, delta, suffix, basis }: { label: string; value: ReactNode; unit?: string; delta: number | null; suffix: string; basis: string }) {
  return (
    <div className={styles.metric} title={basis}>
      <span className={styles.metricLabel}>{label}</span>
      <span className={styles.metricValue}>
        <span className={styles.metricNumber}>{value}</span>
        {unit ? <span className={styles.metricUnit}>{unit}</span> : null}
        {delta ? (
          <span className={styles.delta} data-down={delta < 0}>
            {delta > 0 ? '↑' : '↓'} {Math.abs(delta)}
            {suffix}
          </span>
        ) : null}
      </span>
    </div>
  )
}

function Incomplete({
  items,
  submitting,
  reset,
  onSelect,
  onBulk,
}: {
  items: IncompleteItem[]
  submitting: boolean
  reset: number
  onSelect: (item: IncompleteItem) => void
  onBulk: (items: IncompleteItem[]) => void
}) {
  const [selecting, setSelecting] = useState(false)
  const [keys, setKeys] = useState<string[]>([])

  useEffect(() => {
    const live = new Set(items.map(incompleteItemKey))
    setKeys((prev) => prev.filter((key) => live.has(key)))
  }, [items])

  useEffect(() => {
    if (reset === 0) return
    setSelecting(false)
    setKeys([])
  }, [reset])

  const selected = items.filter((item) => keys.includes(incompleteItemKey(item)))
  const mode = selecting && items.length > 0

  return (
    <section className={styles.panel} data-gap="sm" data-tour="student-incomplete">
      <div className={styles.head}>
        <Heading title={MSG.incompleteTitle} count={items.length} />
        {items.length > 0 && !mode ? (
          <MobileTextButton muted onClick={() => setSelecting(true)}>
            {MSG.bulkActionLabel}
          </MobileTextButton>
        ) : null}
      </div>
      {mode ? (
        <>
          <p className={styles.caption}>{selected.length > 0 ? MSG.bulkSelected(selected.length) : MSG.bulkSelectHint}</p>
          <div className={actions}>
            <MobileSmallButton
              tone="outline"
              compact
              onClick={() => setKeys(selected.length === items.length ? [] : items.map(incompleteItemKey))}
            >
              {MSG.bulkSelectAll}
            </MobileSmallButton>
            <MobileSmallButton
              tone="gray"
              compact
              disabled={submitting}
              onClick={() => {
                setSelecting(false)
                setKeys([])
              }}
            >
              {MSG.bulkCancel}
            </MobileSmallButton>
            <MobileSmallButton compact disabled={selected.length === 0 || submitting} onClick={() => onBulk(selected)}>
              {MSG.bulkConfirm}
            </MobileSmallButton>
          </div>
        </>
      ) : null}
      {items.length === 0 ? (
        <p className={kit.empty}>{MSG.noIncomplete}</p>
      ) : (
        <div className={styles.items}>
          {items.map((item) => {
            const key = incompleteItemKey(item)
            const on = keys.includes(key)
            return (
              <div key={key} className={styles.item}>
                <button
                  type="button"
                  className={styles.itemOpen}
                  disabled={submitting}
                  role={mode ? 'checkbox' : undefined}
                  aria-checked={mode ? on : undefined}
                  onClick={() =>
                    mode ? setKeys((prev) => (on ? prev.filter((k) => k !== key) : [...prev, key])) : onSelect(item)
                  }
                >
                  {mode ? <MobileCheck on={on} /> : null}
                  <span className={styles.itemCopy}>
                    <span className={styles.caption}>
                      {[formatLessonDateKo(item.lesson_date), item.class_name].filter(Boolean).join(' · ')}
                    </span>
                    <span className={styles.itemName}>{item.item_name}</span>
                  </span>
                </button>
                {mode ? null : (
                  <MobileSmallButton
                    tone="soft"
                    compact
                    disabled={submitting}
                    aria-label={`${item.item_name} ${MSG.completeActionLabel}`}
                    onClick={() => onSelect(item)}
                  >
                    완료
                  </MobileSmallButton>
                )}
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

function Row({ label, strong, children }: { label: string; strong?: boolean; children: ReactNode }) {
  return (
    <span className={styles.entryRow}>
      <span className={styles.entryLabel}>{label}</span>
      <span className={styles.entryValue} data-strong={strong}>
        {children}
      </span>
    </span>
  )
}

function Status({ tone, children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={styles.status} data-tone={tone}>
      {children}
    </span>
  )
}

function attendanceTone(value: string): Tone {
  if (value.includes('결석')) return 'error'
  if (value.includes('지각') || value.includes('조퇴')) return 'warning'
  if (value.includes('출석')) return 'brand'
  return undefined
}

function Lessons({ lessons }: { lessons: LessonHistoryRow[] }) {
  if (lessons.length === 0) return <p className={kit.empty}>{MSG.noLessons}</p>
  return (
    <ul className={styles.list}>
      {lessons.map((row) => {
        const attendance = row.attendance?.trim()
        return (
          <li key={row.lesson_record_id} className={styles.entry}>
            <span className={styles.entryTop}>{formatLessonDateKo(row.lesson_date)}</span>
            <Row label={MSG.thClass}>{row.class_name}</Row>
            <Row label={MSG.thTemplate}>{row.template_name}</Row>
            <Row label={MSG.thAttendance}>
              <Status tone={attendance ? attendanceTone(attendance) : undefined}>{attendance || MSG.attendanceEmpty}</Status>
            </Row>
          </li>
        )
      })}
    </ul>
  )
}

const TYPE_LABEL = { LESSON: MSG.alimTypeLesson, ATTENDANCE: MSG.alimTypeAttendance, BROADCAST: MSG.alimTypeBroadcast }
const channel = (type: StudentAlimtalkMessage['phone_type']) => (type === 'STUDENT' ? MSG.alimStudent : MSG.alimParent)
const sendTone = (status: string, manual?: boolean): Tone =>
  manual ? 'warning' : status === 'SUCCESS' ? 'success' : status === 'FAIL' ? 'error' : undefined

function rowStatus(row: AlimtalkHistoryRow) {
  if (row.status === 'PENDING') return <Status>보내는 중</Status>
  if (needsManualTextOnly(row.messages)) return <Status tone="warning">{MANUAL_TEXT_LABEL}</Status>
  return <Status tone={sendTone(row.status)}>{row.status === 'SUCCESS' ? MSG.alimSentOk : MSG.alimSentFail}</Status>
}

function Alimtalk({ rows }: { rows: AlimtalkHistoryRow[] }) {
  const [openId, setOpenId] = useState<number | null>(null)
  if (rows.length === 0) return <p className={kit.empty}>{MSG.noAlim}</p>
  return (
    <ul className={styles.list}>
      {rows.map((row) => {
        const open = openId === row.batch_id
        const token = row.messages.find((m) => m.phone_type === 'PARENT' && m.parent_dashboard_token)?.parent_dashboard_token
        const receivers = [...new Set(row.messages.map((m) => channel(m.phone_type)))].join(', ')
        return (
          <li key={row.batch_id} className={styles.entry}>
            <button type="button" className={styles.entryOpen} aria-expanded={open} onClick={() => setOpenId(open ? null : row.batch_id)}>
              <span className={styles.entryTop}>
                <MobileIcon name={open ? 'chevron-down-sub' : 'chevron-right-sub'} size={16} />
                <span className={styles.entryTitle}>{formatSent(row.sent_at)}</span>
                {rowStatus(row)}
              </span>
              <Row label={MSG.thAlimClass}>{row.class_name ?? '—'}</Row>
              <Row label={MSG.thAlimType}>{TYPE_LABEL[row.type]}</Row>
              <Row label="받는 사람" strong>
                {receivers || '—'}
              </Row>
            </button>
            {open ? (
              <div className={styles.expanded}>
                <div className={styles.statusRow}>
                  {row.messages.map((m) => (
                    <Status key={m.message_id} tone={sendTone(m.status, m.kakao_unavailable)}>
                      {channel(m.phone_type)} {messageStatusLabel(m)}
                    </Status>
                  ))}
                </div>
                {row.messages.map((m) => (
                  <div key={m.message_id} className={styles.message}>
                    <p className={styles.caption}>
                      [{m.phone_type === 'STUDENT' ? MSG.alimStudentMsg : MSG.alimParentMsg}] {maskPhone(m.phone)}
                    </p>
                    {m.status === 'FAIL' && !m.kakao_unavailable && m.error_message ? (
                      <p className={kit.error}>
                        {channel(m.phone_type)} {m.error_message}
                      </p>
                    ) : null}
                    <p className={styles.messageBox}>{m.message_body}</p>
                  </div>
                ))}
                {token ? (
                  <MobileSmallButton tone="outline" full onClick={() => window.open(`/parent/${token}`, '_blank')}>
                    {MSG.alimOpenParent}
                  </MobileSmallButton>
                ) : null}
              </div>
            ) : null}
          </li>
        )
      })}
    </ul>
  )
}

export function MobileStudentLoading() {
  const router = useRouter()
  return (
    <div className={`${kit.page} ${styles.screen}`}>
      <MobileAppBar title={MSG.pageTitle} onBack={() => router.back()} />
      <p className={kit.empty}>{MSG.loading}</p>
    </div>
  )
}

export default function MobileStudentDashboard({
  dash,
  detail,
  openingParent,
  onOpenParent,
}: {
  dash: Dash
  detail: StudentDetail
  openingParent: boolean
  onOpenParent: () => void
}) {
  const router = useRouter()
  const tour = useTutorial()
  const addToast = useToastStore((s) => s.addToast)
  const { setMainTab } = dash
  const anchor = tour.screenAnchor ?? (tour.status === 'in_progress' && !tour.hidden ? tour.anchor : null)

  useEffect(() => {
    if (anchor === 'student-scores' || anchor === 'student-ai') setMainTab('scores')
  }, [anchor, setMainTab])

  const parents = listParentPhones(detail)
  const score = dash.recentScoreParsed
  const info: Array<[string, ReactNode]> = [
    [MSG.academy, dash.academyName],
    [MSG.className, dash.classLabel.full],
    ['학교', detail.school_name?.trim() || '-'],
    [MSG.grade, detail.grade?.trim() || '-'],
    ['학생 전화', detail.phone?.trim() || '-'],
    ['학부모 전화', parents.length ? parents.map((phone) => <span key={phone}>{phone}</span>) : '-'],
  ]

  return (
    <div className={`${kit.page} ${styles.screen}`}>
      <MobileAppBar title={<span data-tour="student-heading">{MSG.pageTitle}</span>} onBack={() => router.back()}>
        <button
          type="button"
          className={styles.help}
          aria-label="안내 다시 보기"
          onClick={() => {
            if (!tour.ready) return
            if (tour.status !== 'completed') {
              addToast({ variant: 'warning', message: '처음 가이드를 끝낸 뒤에 볼 수 있어요.' })
              return
            }
            setMainTab('scores')
            tour.replay('student')
          }}
        >
          <MobileIcon name="menu-help" size={24} />
        </button>
        <ProfileAvatarButton tone="brand" />
      </MobileAppBar>

      <div className={styles.body}>
        <div className={styles.top}>
          <MobileSmallButton tone="soft" full disabled={openingParent} onClick={onOpenParent} data-tour="parent-dashboard">
            {MSG.parentView}
          </MobileSmallButton>
        </div>
        <div className={styles.stack}>
          <section className={styles.panel} data-tour="student-profile">
            <div className={styles.profileHead}>
              <span className={styles.avatar} aria-hidden>
                {detail.name.trim().slice(0, 1)}
              </span>
              <h2 className={styles.name}>{detail.name}</h2>
              {detail.locked ? null : (
                <MobileSmallButton tone="gray" compact aria-label={MSG.editStudent} onClick={dash.editStudent.open}>
                  정보 수정
                </MobileSmallButton>
              )}
            </div>
            {detail.locked ? <p className={styles.caption}>잠김 · 삭제만 할 수 있습니다</p> : null}
            <dl className={styles.info}>
              {info.map(([label, value]) => (
                <div key={label} className={styles.infoRow}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <Memo memo={detail.memo ?? ''} locked={Boolean(detail.locked)} onSave={dash.saveMemo} />

          <div className={styles.metrics} data-tour="student-stats">
            <Metric label={MSG.monthAttend} value={dash.monthlyAttendancePct} unit="%" delta={dash.attendanceDelta} suffix="%p" basis={MSG.vsLastMonth} />
            <Metric
              label={MSG.recentScore}
              value={score?.earned != null ? formatScoreNum(score.earned) : '—'}
              unit={score?.earned == null ? undefined : score.max != null && score.max !== 100 ? `/ ${formatScoreNum(score.max)}점` : '점'}
              delta={dash.scoreDelta}
              suffix={dash.scoreDeltaIsPercent ? '%' : '점'}
              basis={MSG.recentScoreTitle}
            />
            <Metric label="과제 완료율" value={dash.monthlyCompletionPct} unit="%" delta={dash.completionDelta} suffix="%p" basis={MSG.vsLastMonth} />
          </div>

          <Incomplete
            items={detail.incomplete_items}
            submitting={dash.completeSubmitting}
            reset={dash.bulkModeReset}
            onSelect={dash.setCompletePending}
            onBulk={dash.setBulkPending}
          />

          <section className={styles.panel}>
            <Tabs label="학생 기록" value={dash.mainTab} items={TABS} onChange={setMainTab} />
            {dash.mainTab === 'scores' ? (
              <div className={styles.tabBody}>
                <div className={styles.tabBody} data-tour="student-scores">
                  <div className={styles.periods}>
                    {PERIODS.map((period) => (
                      <FilterChip key={period.key} on={dash.period === period.key} label={period.label} onClick={() => dash.setPeriod(period.key)} />
                    ))}
                  </div>
                  <MobileScoreChart key={dash.period} rows={dash.scoreRows} />
                </div>
                <div className={styles.ai} data-tour="student-ai">
                  <div className={styles.aiHead}>
                    <h3 className={styles.aiLabel}>{MSG.aiTitle}</h3>
                    <MobileTextButton icon="resend" disabled={dash.aiLoading} onClick={() => void dash.loadAi(true)}>
                      {MSG.refreshAi}
                    </MobileTextButton>
                  </div>
                  {dash.aiLoading ? (
                    <p className={styles.aiText}>{MSG.analyzing}</p>
                  ) : dash.aiSections.length > 0 ? (
                    dash.aiSections.map((section, index) => (
                      <div key={`${section.title}-${index}`} className={styles.aiSection}>
                        <h4 className={styles.aiLabel}>{section.title}</h4>
                        {section.kind === 'list' ? (
                          <ul className={styles.aiList}>
                            {section.items.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        ) : (
                          <p className={styles.aiText}>{section.items.join(' ')}</p>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className={styles.aiText}>{dash.aiText ?? MSG.aiEmpty}</p>
                  )}
                </div>
              </div>
            ) : dash.mainTab === 'lessons' ? (
              <Lessons lessons={dash.lessons} />
            ) : (
              <Alimtalk rows={dash.alimRows} />
            )}
          </section>
        </div>
      </div>

      <MobileDialog
        open={dash.completePending != null || (dash.bulkPending?.length ?? 0) > 0}
        centered
        onClose={() => {
          if (dash.completeSubmitting) return
          dash.setCompletePending(null)
          dash.setBulkPending(null)
        }}
        onConfirm={dash.completePending != null ? dash.runCompletePending : dash.runBulkComplete}
        title={dash.completePending != null ? MSG.confirmComplete : MSG.confirmBulkComplete(dash.bulkPending?.length ?? 0)}
        description={MSG.confirmCompleteDesc.join('\n')}
        confirmLabel={MSG.completeActionLabel}
        busy={dash.completeSubmitting}
      />
      <AddStudentFormModal
        isOpen={dash.editStudent.isOpen}
        onClose={dash.editStudent.close}
        mode="edit"
        studentId={detail.id}
        defaultValues={{
          name: detail.name,
          phone: detail.phone,
          parent_phone: detail.parent_phone,
          parent_phone_2: detail.parent_phone_2 ?? '',
          school_name: detail.school_name,
          grade: detail.grade ?? '',
          class_ids: detail.classes.map((c) => c.id),
        }}
        onConfirm={dash.updateStudent}
      />
    </div>
  )
}
