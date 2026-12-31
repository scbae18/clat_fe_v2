'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import Button from '@/components/common/Button'
import Toggle from '@/components/common/Toggle'
import { UnsavedChangesGuard } from '@/components/common/UnsavedChangesGuard'
import useToast from '@/hooks/useToast'
import SaveIcon from '@/assets/icons/dashboard/icon-save-filled.svg'
import GripIcon from '@/assets/icons/dashboard/icon-drag-handle.svg'
import BookIcon from '@/assets/icons/dashboard/icon-book-filled.svg'
import FeedbackIcon from '@/assets/icons/dashboard/icon-feedback-filled.svg'
import CheckIcon from '@/assets/icons/dashboard/icon-check-filled.svg'
import ChartIcon from '@/assets/icons/dashboard/icon-chart-filled.svg'
import ClockIcon from '@/assets/icons/dashboard/icon-clock-filled.svg'
import CalendarIcon from '@/assets/icons/dashboard/icon-calendar-filled.svg'
import ParentDashboardView from '@/app/parent/_components/ParentDashboardView'
import { LessonToolsHeader } from '../_components/LessonToolsHeader'
import {
  DEFAULT_PARENT_DASHBOARD_SECTIONS,
  type ParentDashboardData,
  type ParentDashboardSection,
  type ParentDashboardSectionId,
} from '@/services/parentDashboard'
import { parentDashboardSettingsService } from '@/services/parentDashboardSettings'
import { useIsPhone } from '@/hooks/useIsPhone'
import MobileDashboardSettings from './_components/MobileDashboardSettings'
import * as styles from './dashboardSettings.css'

const COPY: Record<
  ParentDashboardSectionId,
  { name: string; description: string; Icon: typeof FeedbackIcon }
> = {
  feedback: { name: '선생님 피드백', description: 'AI가 써 준 학생별 피드백', Icon: FeedbackIcon },
  incomplete: { name: '미완료', description: '아직 끝내지 않은 과제 · 할 일', Icon: CheckIcon },
  score_trend: { name: '점수 추이', description: '최근 시험 점수 변화 그래프', Icon: ChartIcon },
  recent: { name: '최근 수업', description: '지난 수업 날짜 · 출결 · 점수 이력', Icon: ClockIcon },
  attendance_rate: { name: '출석률', description: '이번 달 출석 비율', Icon: CalendarIcon },
}

const SAMPLE: ParentDashboardData = {
  student_name: '홍길동',
  class_name: '미적분A반',
  academy_name: '클랫학원',
  lesson_date: '2026-04-06',
  lesson_summary: {
    attendance: '출석',
    scores: [{ name: '단원평가', value: '87점' }],
    extra_items: [{ name: '과제', value: '완료' }],
  },
  ai_feedback:
    '길동이가 이번 주 이차함수 단원에서 꾸준히 노력한 흔적이 보여요. 특히 계산 정확도가 지난달보다 눈에 띄게 향상됐어요. 다음 수업 전에 오답 3문항을 한 번 더 풀어보면 좋을 것 같습니다.',
  ai_feedback_status: 'ready',
  show_ai_label: false,
  incomplete_items: [
    {
      item_name: '이차함수 연습문제',
      note: null,
      lesson_date: '2026-04-04',
      class_name: '미적분A반',
      template_name: '수업',
    },
    {
      item_name: '이차함수 연습문제',
      note: null,
      lesson_date: '2026-04-09',
      class_name: '미적분A반',
      template_name: '수업',
    },
  ],
  recent_lessons: [
    {
      lesson_date: '2026-04-06',
      class_name: '미적분 A반',
      template_name: '수업',
      attendance: '출석',
      scores: [{ item_name: '단원평가', value: '87점' }],
    },
    {
      lesson_date: '2026-04-04',
      class_name: '미적분 A반',
      template_name: '수업',
      attendance: '출석',
      scores: [{ item_name: '단원평가', value: '92점' }],
    },
  ],
  score_trend: {
    item_name: '단원평가',
    summary: '최근 5번 단원평가 · 지난번보다 3%p 올랐어요',
    points: [
      { lesson_date: '2026-03-09', value: '72/100', earned: 72, max: 100, percent: 72 },
      { lesson_date: '2026-03-16', value: '78/100', earned: 78, max: 100, percent: 78 },
      { lesson_date: '2026-03-23', value: '75/100', earned: 75, max: 100, percent: 75 },
      { lesson_date: '2026-03-30', value: '84/100', earned: 84, max: 100, percent: 84 },
      { lesson_date: '2026-04-06', value: '87/100', earned: 87, max: 100, percent: 87 },
    ],
  },
  attendance_rate: {
    percent: 92,
    attended_count: 11,
    total_count: 12,
    month: '2026-04',
  },
}

function sameSections(a: ParentDashboardSection[], b: ParentDashboardSection[]) {
  return a.length === b.length && a.every((row, index) => row.id === b[index]?.id && row.enabled === b[index]?.enabled)
}

function SortableRow({
  section,
  disabled,
  onToggle,
}: {
  section: ParentDashboardSection
  disabled: boolean
  onToggle: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: section.id,
    disabled,
  })
  const copy = COPY[section.id]
  const Icon = copy.Icon
  return (
    <div
      ref={setNodeRef}
      className={`${styles.row}${isDragging ? ` ${styles.rowDragging}` : ''}`}
      style={{ transform: CSS.Transform.toString(transform), transition }}
    >
      <button type="button" className={styles.grip} aria-label={`${copy.name} 순서 바꾸기`} {...attributes} {...listeners}>
        <GripIcon className={styles.icon20} />
      </button>
      <span className={styles.rowIcon}>
        <Icon className={styles.icon20} />
      </span>
      <div className={styles.rowText}>
        <span className={styles.rowName}>{copy.name}</span>
        <span className={styles.rowDesc}>{copy.description}</span>
      </div>
      <Toggle checked={section.enabled} onChange={onToggle} disabled={disabled} />
    </div>
  )
}

export default function ParentDashboardSettingsPage() {
  const isPhone = useIsPhone()
  const { success, error } = useToast()
  const [saved, setSaved] = useState<ParentDashboardSection[]>(DEFAULT_PARENT_DASHBOARD_SECTIONS)
  const [sections, setSections] = useState<ParentDashboardSection[]>(DEFAULT_PARENT_DASHBOARD_SECTIONS)
  const [loading, setLoading] = useState(true)
  const [ready, setReady] = useState(false)
  const [saving, setSaving] = useState(false)
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }))
  const dirty = useMemo(() => !sameSections(sections, saved), [sections, saved])

  const load = () => {
    setLoading(true)
    setReady(false)
    parentDashboardSettingsService
      .get()
      .then((res) => {
        setSaved(res.sections)
        setSections(res.sections)
        setReady(true)
      })
      .catch(() => {
        error('학습 대시보드 설정을 불러오지 못했어요.')
      })
      .finally(() => {
        setLoading(false)
      })
  }

  useEffect(() => {
    let alive = true
    parentDashboardSettingsService
      .get()
      .then((res) => {
        if (!alive) return
        setSaved(res.sections)
        setSections(res.sections)
        setReady(true)
      })
      .catch(() => {
        if (alive) error('학습 대시보드 설정을 불러오지 못했어요.')
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
    // useToast() returns new function refs each render; [error] would refetch and reset toggles.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- load settings once on mount
  }, [])

  const preview = useMemo<ParentDashboardData>(
    () => ({ ...SAMPLE, dashboard_layout: { sections } }),
    [sections],
  )

  const onDragEnd = (event: DragEndEvent) => {
    if (!ready || saving) return
    const { active, over } = event
    if (!over || active.id === over.id) return
    setSections((current) => {
      const from = current.findIndex((row) => row.id === active.id)
      const to = current.findIndex((row) => row.id === over.id)
      if (from < 0 || to < 0) return current
      return arrayMove(current, from, to)
    })
  }

  const save = async () => {
    if (!ready) return
    setSaving(true)
    try {
      const next = await parentDashboardSettingsService.save(sections)
      setSaved(next.sections)
      setSections(next.sections)
      success('학습 대시보드 구성을 저장했어요.')
    } catch {
      error('학습 대시보드 구성을 저장하지 못했어요.')
    } finally {
      setSaving(false)
    }
  }

  const reset = async () => {
    setSaving(true)
    try {
      const next = await parentDashboardSettingsService.reset()
      setSaved(next.sections)
      setSections(next.sections)
      success('기본값으로 되돌렸어요.')
    } catch {
      error('기본값으로 되돌리지 못했어요.')
    } finally {
      setSaving(false)
    }
  }

  if (isPhone == null) return null
  if (isPhone) {
    return (
      <UnsavedChangesGuard
        dirty={ready && dirty}
        mobileDialog
        title="저장하지 않은 변경이 있어요"
        description="저장하지 않고 나가면 바꾼 내용이 사라져요."
        confirmLabel="나가기"
        cancelLabel="계속 편집하기"
      >
        <MobileDashboardSettings
          sections={sections}
          loading={loading}
          ready={ready}
          saving={saving}
          onToggle={(id) => {
            if (!ready || saving) return
            setSections((current) =>
              current.map((row) => (row.id === id ? { ...row, enabled: !row.enabled } : row)),
            )
          }}
          onDragEnd={onDragEnd}
          onSave={() => void save()}
          onReset={() => void reset()}
          onReload={load}
        />
      </UnsavedChangesGuard>
    )
  }

  return (
    <>
      <UnsavedChangesGuard
        dirty={ready && dirty}
        appearance="ai-leave"
        title="저장하지 않은 변경이 있어요"
        description="저장하지 않고 나가면 바꾼 내용이 사라져요."
      />
      <LessonToolsHeader />
      <div className={styles.layout}>
        <div className={styles.editorCol}>
          <div className={styles.editor}>
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionName}>기본 항목</span>
                <span className={styles.sectionHint}>대시보드 맨 위에 항상 보여요</span>
              </h2>
              <div className={styles.fixedRow}>
                <span className={styles.rowIcon}>
                  <BookIcon className={styles.icon20} />
                </span>
                <div className={styles.rowText}>
                  <span className={styles.rowName}>수업 요약</span>
                  <span className={styles.rowDesc}>출결 · 점수 · 과제 등 오늘 수업 결과</span>
                </div>
                <span className={styles.badge}>기본값 · 항상 보여요</span>
              </div>
            </div>
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionName}>선택 항목</span>
                <span className={styles.sectionHint}>켜면 보이고, 끌어서 순서를 바꿀 수 있어요</span>
              </h2>
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
                <SortableContext items={sections.map((row) => row.id)} strategy={verticalListSortingStrategy}>
                  <div className={styles.list}>
                    {sections.map((section) => (
                      <SortableRow
                        key={section.id}
                        section={section}
                        disabled={!ready || saving}
                        onToggle={() => {
                          if (!ready || saving) return
                          setSections((current) =>
                            current.map((row) =>
                              row.id === section.id ? { ...row, enabled: !row.enabled } : row,
                            ),
                          )
                        }}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            </div>
            <div className={styles.actions}>
              <Button
                type="button"
                variant="primary"
                size="sm"
                leftIcon={<SaveIcon className={styles.icon20} />}
                onClick={() => void save()}
                disabled={!ready || saving}
              >
                {saving ? '저장 중...' : '저장'}
              </Button>
              <button
                type="button"
                className={styles.resetButton}
                onClick={() => void reset()}
                disabled={!ready || saving}
              >
                기본값으로 되돌리기
              </button>
              {!ready && !loading ? (
                <Button type="button" variant="primary" size="sm" onClick={load}>
                  다시 불러오기
                </Button>
              ) : null}
            </div>
          </div>
          <div className={styles.note}>
            <p className={styles.noteText}>
              수업 요약에 들어가는 항목(출결 · 점수 · 과제 등)은 수업 템플릿에서 정해요.
            </p>
            <Link className={styles.noteLink} href="/template">
              수업 템플릿 보기 →
            </Link>
          </div>
        </div>
        <aside className={styles.previewCard}>
          <div className={styles.previewHead}>
            <h2 className={styles.previewTitle}>대시보드 미리보기</h2>
            <p className={styles.previewHint}>학부모·학생이 알림톡 링크로 보는 화면이에요.</p>
          </div>
          <div className={styles.previewPhone}>
            <div className={styles.previewTabs}>
              <span className={`${styles.previewTab} ${styles.previewTabOn}`}>이번 수업</span>
              <span className={styles.previewTab}>지난 수업</span>
              <span className={styles.previewTab}>공지</span>
            </div>
            <ParentDashboardView data={preview} embed figmaHero />
          </div>
          <div className={styles.previewFade} />
        </aside>
      </div>
    </>
  )
}
