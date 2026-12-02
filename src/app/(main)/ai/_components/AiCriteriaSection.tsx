'use client'

import type { AiSettings } from '@/services/aiSettings'
import * as styles from '../aiSettings.css'
import {
  DATA_PERIODS,
  FEEDBACK_LENGTHS,
  INCLUDE_FIELDS,
} from '../_lib/aiSettingsShared'

type AiCriteriaSectionProps = {
  settings: AiSettings
  onUpdate: <K extends keyof AiSettings>(key: K, value: AiSettings[K]) => void
  lengthLocked?: boolean
}

export function AiCriteriaSection({ settings, onUpdate, lengthLocked = false }: AiCriteriaSectionProps) {
  return (
    <section className={styles.card}>
      <h2 className={styles.sectionTitle}>피드백 생성 기준</h2>

      <div className={styles.optionGroup} data-tour="ai-period">
        <h3 className={styles.fieldTitleInline}>데이터 기간</h3>
        <div className={styles.chipRow}>
          {DATA_PERIODS.map((it) => {
            const active = settings.data_period === it.value
            return (
              <button
                key={it.value}
                type="button"
                className={`${styles.chip} ${active ? styles.chipActive : styles.chipInactive}`}
                onClick={() => onUpdate('data_period', it.value)}
              >
                {it.label}
              </button>
            )
          })}
        </div>
      </div>

      <div
        className={lengthLocked ? `${styles.optionGroup} ${styles.sectionDisabled}` : styles.optionGroup}
        data-tour="ai-length"
      >
        <h3 className={styles.fieldTitleInline}>피드백 길이</h3>
        <div className={styles.chipRow}>
          {FEEDBACK_LENGTHS.map((it) => {
            const active = settings.feedback_length === it.value
            return (
              <button
                key={it.value}
                type="button"
                className={`${styles.chip} ${active ? styles.chipActive : styles.chipInactive}`}
                onClick={() => onUpdate('feedback_length', it.value)}
              >
                {it.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className={styles.optionGroup} data-tour="ai-include">
        <div className={styles.includeTitleRow}>
          <h3 className={styles.fieldTitleInline}>필수 포함 내용</h3>
          <span className={styles.includeHint}>여러 개 고를 수 있어요</span>
        </div>
        <div className={styles.chipRow}>
          {INCLUDE_FIELDS.map((field) => {
            const active = Boolean(settings[field.key])
            return (
              <button
                key={field.key}
                type="button"
                className={`${styles.chip} ${active ? styles.chipActive : styles.chipInactive}`}
                onClick={() => onUpdate(field.key, !active)}
              >
                {field.label}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
