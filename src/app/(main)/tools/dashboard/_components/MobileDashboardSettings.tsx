'use client'

import { useState, type ReactNode } from 'react'
import type { DragEndEvent } from '@dnd-kit/core'
import { MobileIcon } from '@/components/mobile/MobileUi'
import { MobileNotice, MobilePillButton, MobileProgress, MobileSmallButton } from '@/components/mobile/MobileKit'
import type { ParentDashboardSection, ParentDashboardSectionId, ParentScoreTrend } from '@/services/parentDashboard'
import { TrendChart } from '@/app/(main)/lesson/[id]/_components/MobileAlimtalk/MobileDashboardEditor'
import * as send from '@/app/(main)/lesson/[id]/_components/MobileAlimtalk/MobileAlimtalk.css'
import {
  ToolsLead,
  ToolsPanel,
  ToolsScreen,
  ToolsSortItem,
  ToolsSortable,
  ToolsTabs,
  ToolsTemplateLink,
  ToolsToggle,
} from '../../_components/MobileTools/MobileTools'
import * as tools from '../../_components/MobileTools/MobileTools.css'
import * as styles from './MobileDashboardSettings.css'

type Tab = 'items' | 'preview'

const TABS: Array<{ id: Tab; label: string }> = [
  { id: 'items', label: '항목' },
  { id: 'preview', label: '미리보기' },
]

const COPY: Record<ParentDashboardSectionId, { name: string; desc: string; icon: string }> = {
  feedback: { name: '선생님 피드백', desc: 'AI 또는 직접 쓴 피드백', icon: 'feedback' },
  incomplete: { name: '해야 할 것', desc: '미완료 과제, 오답', icon: 'incomplete' },
  score_trend: { name: '점수 추이', desc: '최근 시험 점수 그래프', icon: 'trend' },
  recent: { name: '최근 수업 이력', desc: '최근 수업의 출결, 점수 기록', icon: 'recent' },
  attendance_rate: { name: '출석률', desc: '이번 달 출석 비율', icon: 'attendance' },
}

const SUMMARY = [
  ['출결', '출석'],
  ['시험 점수', '92점'],
  ['과제', '완료'],
]
const TODOS = [
  { name: '수열 워크북 오답', date: '1일 지남', late: true },
  { name: '교재 62~70쪽 예습', date: '12월 29일', late: false },
]
const TREND: ParentScoreTrend = {
  item_name: '시험',
  summary: '지난번보다 7점 올랐어요',
  points: (
    [
      ['2026-12-14', 72],
      ['2026-12-15', 80],
      ['2026-12-20', 76],
      ['2026-12-22', 85],
      ['2026-12-27', 92],
    ] as const
  ).map(([date, score]) => ({ lesson_date: date, value: `${score}/100`, earned: score, max: 100, percent: score })),
}
const RECENT = [
  { date: '12월 27일 (일)', absent: false, note: '시험 92점' },
  { date: '12월 22일 (화)', absent: false, note: '시험 85점' },
  { date: '12월 21일 (월)', absent: true, note: '기록 없음' },
]

function Card({ icon, title, children }: { icon: string; title: string; children: ReactNode }) {
  return (
    <section className={styles.card}>
      <h3 className={styles.cardTitle}>
        <MobileIcon name={`tools-card-${icon}`} size={20} />
        {title}
      </h3>
      {children}
    </section>
  )
}

function PreviewCard({ id }: { id: ParentDashboardSectionId }) {
  const { name, icon } = COPY[id]
  switch (id) {
    case 'feedback':
      return (
        <Card icon={icon} title={name}>
          <p className={send.line}>
            하늘이가 수열의 귀납적 정의 단원에서 꾸준히 노력한 흔적이 보여요. 특히 점화식 세우기가 지난번보다 눈에
            띄게 좋아졌어요. 다음 수업 전에 오답 3문항을 한 번 더 풀어 보면 좋을 것 같아요.
          </p>
        </Card>
      )
    case 'incomplete':
      return (
        <Card icon={icon} title={name}>
          <ul className={styles.list}>
            {TODOS.map((todo) => (
              <li key={todo.name} className={styles.todo}>
                <span className={send.grow}>{todo.name}</span>
                <span className={send.todoDate} data-late={todo.late}>
                  {todo.date}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      )
    case 'score_trend':
      return (
        <Card icon={icon} title={name}>
          <p className={send.line}>{TREND.summary}</p>
          <TrendChart trend={TREND} />
        </Card>
      )
    case 'recent':
      return (
        <Card icon={icon} title={name}>
          <ul className={styles.timeline}>
            {RECENT.map((lesson) => (
              <li key={lesson.date} className={styles.stop}>
                <span className={styles.stopDate}>{lesson.date}</span>
                <span className={styles.stopRow}>
                  <span>2반</span>
                  <span className={styles.present} data-absent={lesson.absent}>
                    {lesson.absent ? '결석' : '출석'}
                  </span>
                  <span className={styles.stopNote}>{lesson.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </Card>
      )
    case 'attendance_rate':
      return (
        <Card icon={icon} title="이번 달 출석률">
          <p className={styles.rate}>
            92<span>%</span>
          </p>
          <p className={tools.hint}>12월 수업 12번 중 11번 출석했어요.</p>
          <MobileProgress percent={92} />
        </Card>
      )
    default:
      return null
  }
}

export default function MobileDashboardSettings({
  sections,
  loading,
  ready,
  saving,
  onToggle,
  onDragEnd,
  onSave,
  onReset,
  onReload,
}: {
  sections: ParentDashboardSection[]
  loading: boolean
  ready: boolean
  saving: boolean
  onToggle: (id: ParentDashboardSectionId) => void
  onDragEnd: (event: DragEndEvent) => void
  onSave: () => void
  onReset: () => void
  onReload: () => void
}) {
  const [tab, setTab] = useState<Tab>('items')
  const locked = !ready || saving
  const shown = sections.filter((section) => COPY[section.id])

  return (
    <ToolsScreen
      title="학습 대시보드 설정"
      actions={
        <>
          {tab === 'items' ? (
            <MobilePillButton disabled={locked} onClick={onReset}>
              기본값으로 되돌리기
            </MobilePillButton>
          ) : null}
          <MobilePillButton primary disabled={locked} onClick={onSave}>
            {saving ? '저장 중...' : '저장'}
          </MobilePillButton>
        </>
      }
    >
      <ToolsTabs label="학습 대시보드 설정" value={tab} items={TABS} onChange={setTab} />
      {!ready && !loading ? (
        <div className={tools.inset}>
          <MobileNotice>학습 대시보드 설정을 불러오지 못했어요.</MobileNotice>
          <MobileSmallButton tone="soft" full onClick={onReload}>
            다시 불러오기
          </MobileSmallButton>
        </div>
      ) : null}
      {tab === 'items' ? (
        <>
          <ToolsLead>{'학부모와 학생이 알림톡 링크로 보는\n학습 대시보드에 어떤 내용을 보여줄지 정해요.'}</ToolsLead>
          <div className={tools.stack}>
            <ToolsPanel title="기본 항목" hint="대시보드 맨 위에 항상 보여요">
              <div className={tools.item} data-fixed="true">
                <MobileIcon name="tools-book" size={20} />
                <span className={tools.itemCopy}>
                  <span className={tools.itemName}>오늘 수업 요약</span>
                  <span className={tools.itemDesc}>출결, 점수, 과제 등 수업 결과</span>
                </span>
                <span className={tools.itemFixed}>항상 보여요</span>
              </div>
            </ToolsPanel>
            <ToolsPanel title="선택 항목" hint="켜면 보이고, 끌어서 순서를 바꿔요">
              <ToolsSortable ids={shown.map((section) => section.id)} onDragEnd={onDragEnd}>
                {shown.map((section) => {
                  const copy = COPY[section.id]
                  return (
                    <ToolsSortItem key={section.id} id={section.id} name={copy.name} disabled={locked}>
                      {(grip) => (
                        <>
                          <MobileIcon name={`tools-${copy.icon}`} size={20} />
                          <span className={tools.itemCopy}>
                            <span className={tools.itemName}>{copy.name}</span>
                            <span className={tools.itemDesc}>{copy.desc}</span>
                          </span>
                          <ToolsToggle
                            on={section.enabled}
                            label={copy.name}
                            disabled={locked}
                            onChange={() => onToggle(section.id)}
                          />
                          {grip}
                        </>
                      )}
                    </ToolsSortItem>
                  )
                })}
              </ToolsSortable>
            </ToolsPanel>
            <ToolsTemplateLink>수업 결과에 들어가는 항목(출결, 점수, 과제 등)은 수업 템플릿에서 정해요.</ToolsTemplateLink>
          </div>
        </>
      ) : (
        <>
          <ToolsLead>학부모, 학생이 알림톡 링크로 보는 화면이에요.</ToolsLead>
          <div className={styles.preview}>
            <div className={styles.glowClip} aria-hidden>
              <img className={styles.glow} src="/mobile/tools-glow.svg" alt="" />
            </div>
            <div className={styles.hello}>
              <p className={styles.helloClass}>2반</p>
              <h2 className={styles.helloTitle}>12월 27일 수업 결과</h2>
            </div>
            <Card icon="book" title="오늘 수업 요약">
              <ul className={styles.list}>
                {SUMMARY.map(([label, value]) => (
                  <li key={label} className={send.pair}>
                    <span>{label}</span>
                    <span className={send.pairValue}>{value}</span>
                  </li>
                ))}
              </ul>
            </Card>
            {shown
              .filter((section) => section.enabled)
              .map((section) => (
                <PreviewCard key={section.id} id={section.id} />
              ))}
          </div>
        </>
      )}
    </ToolsScreen>
  )
}
