'use client'

import type {
  AlimtalkHistoryRow,
  LessonHistoryRow,
  ScoreHistoryPoint,
  ScorePeriod,
} from '@/services/studentDashboard'
import TabIndicator from '@/components/common/TabIndicator/TabIndicator'
import { tabBarMotion } from '@/components/common/TabIndicator/tabIndicator.css'
import { useTabIndicator } from '@/components/common/TabIndicator/useTabIndicator'
import { useTabPanelMotion } from '@/components/common/TabIndicator/useTabPanelMotion'
import ScoreLineChart from '../ScoreLineChart'
import * as styles from '../studentDashboard.css'
import { StudentAlimtalkHistory } from './StudentAlimtalkHistory'
import {
  MSG,
  PERIODS,
  type AiSection,
  type MainTab,
} from '../_lib/studentDashboardShared'
import { SparkleIcon } from './StudentDashboardIcons'

type StudentDashboardTabsProps = {
  mainTab: MainTab
  onTabChange: (tab: MainTab) => void
  period: ScorePeriod
  onPeriodChange: (period: ScorePeriod) => void
  scoreRows: ScoreHistoryPoint[]
  lessons: LessonHistoryRow[]
  alimRows: AlimtalkHistoryRow[]
  aiLoading: boolean
  aiText: string | null
  aiSections: AiSection[]
  onRefreshAi: () => void
}

export function StudentDashboardTabs({
  mainTab,
  onTabChange,
  period,
  onPeriodChange,
  scoreRows,
  lessons,
  alimRows,
  aiLoading,
  aiText,
  aiSections,
  onRefreshAi,
}: StudentDashboardTabsProps) {
  const { barRef, ready } = useTabIndicator(mainTab)
  const { viewTab, panelMotionClass } = useTabPanelMotion(mainTab)

  return (
    <div className={styles.panelCard}>
      <div className={`${styles.tabRow} ${tabBarMotion}`} ref={barRef}>
        <button
          type="button"
          className={`${styles.tabBtn}${mainTab === 'scores' ? ` ${styles.tabBtnActive}` : ''}`}
          data-tab-active={mainTab === 'scores' ? 'true' : 'false'}
          onClick={() => onTabChange('scores')}
        >
          {MSG.tabScores}
        </button>
        <button
          type="button"
          className={`${styles.tabBtn}${mainTab === 'lessons' ? ` ${styles.tabBtnActive}` : ''}`}
          data-tab-active={mainTab === 'lessons' ? 'true' : 'false'}
          onClick={() => onTabChange('lessons')}
        >
          {MSG.tabLessons}
        </button>
        <button
          type="button"
          className={`${styles.tabBtn}${mainTab === 'alimtalk' ? ` ${styles.tabBtnActive}` : ''}`}
          data-tab-active={mainTab === 'alimtalk' ? 'true' : 'false'}
          onClick={() => onTabChange('alimtalk')}
        >
          {MSG.tabAlim}
        </button>
        <TabIndicator ready={ready} />
      </div>

      <div className={styles.panelBody}>
        <div className={panelMotionClass || undefined}>
        {viewTab === 'scores' && (
          <>
            <div data-tour="student-scores">
            <div className={styles.periodRow}>
              {PERIODS.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  className={`${styles.periodChip}${period === p.key ? ` ${styles.periodChipActive}` : ''}`}
                  aria-pressed={period === p.key}
                  onClick={() => onPeriodChange(p.key)}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <ScoreLineChart rows={scoreRows} motionKey={`${period}-${scoreRows.length}`} />
            </div>
            <div className={styles.aiBox} data-tour="student-ai">
              <div className={styles.aiTitleRow}>
                <SparkleIcon />
                <span className={styles.aiTitle}>{MSG.aiTitle}</span>
              </div>
              {aiLoading ? (
                <p className={styles.aiBody}>{MSG.analyzing}</p>
              ) : aiSections.length > 0 ? (
                <div className={styles.aiSections}>
                  {aiSections.map((s, idx) => (
                    <div key={`${s.title}-${idx}`} className={styles.aiSection}>
                      <span className={styles.aiSectionTitle}>{s.title}</span>
                      {s.kind === 'list' ? (
                        <ul className={styles.aiList}>
                          {s.items.map((item, i) => (
                            <li key={`${idx}-${i}`} className={styles.aiListItem}>
                              {item}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className={styles.aiSectionBody}>{s.items.join(' ')}</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className={styles.aiBody}>{aiText ?? MSG.aiEmpty}</p>
              )}
              <div className={styles.aiToolbar}>
                <button
                  type="button"
                  className={styles.aiRefreshBtn}
                  disabled={aiLoading}
                  onClick={onRefreshAi}
                >
                  {MSG.refreshAi}
                </button>
              </div>
            </div>
          </>
        )}

        {viewTab === 'lessons' && (
          <>
            {lessons.length === 0 ? (
              <div className={styles.emptyState}>{MSG.noLessons}</div>
            ) : (
              <table className={styles.lessonHistoryTable}>
                <colgroup>
                  <col className={styles.lessonColDate} />
                  <col className={styles.lessonColClass} />
                  <col />
                  <col className={styles.lessonColAttendance} />
                </colgroup>
                <thead>
                  <tr>
                    <th className={styles.th}>{MSG.thDate}</th>
                    <th className={styles.th}>{MSG.thClass}</th>
                    <th className={styles.th}>{MSG.thTemplate}</th>
                    <th className={styles.th}>{MSG.thAttendance}</th>
                  </tr>
                </thead>
                <tbody>
                  {lessons.map((row) => (
                    <tr key={row.lesson_record_id}>
                      <td className={styles.td}>{row.lesson_date}</td>
                      <td className={styles.td}>{row.class_name}</td>
                      <td className={styles.td}>{row.template_name}</td>
                      <td className={styles.td}>{row.attendance?.trim() || MSG.attendanceEmpty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}

        {viewTab === 'alimtalk' && <StudentAlimtalkHistory rows={alimRows} />}
        </div>
      </div>
    </div>
  )
}
