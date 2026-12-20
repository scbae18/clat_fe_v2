'use client'

import type { AiSettings } from '@/services/aiSettings'
import * as styles from '../aiSettings.css'
import { DATA_PERIODS, FEEDBACK_LENGTHS, INCLUDE_FIELDS } from '../_lib/aiSettingsShared'
import { AiChoiceChip, moveRadio } from './AiChoiceChip'

type AiCriteriaSectionProps = {
  settings: AiSettings
  disabled?: boolean
  includeWarning: string | null
  onUpdate: <K extends keyof AiSettings>(key: K, value: AiSettings[K]) => void
}

export function AiCriteriaSection({
  settings,
  disabled = false,
  includeWarning,
  onUpdate,
}: AiCriteriaSectionProps) {
  const periods = DATA_PERIODS.map((it) => it.value)
  const lengths = FEEDBACK_LENGTHS.map((it) => it.value)
  return (
    <section
      className={`${styles.card}${disabled ? ` ${styles.sectionDisabled}` : ''}`}
      aria-disabled={disabled || undefined}
    >
      <h2 className={styles.sectionTitle}>피드백 생성 기준</h2>

      <div className={styles.optionGroup} data-tour="ai-period">
        <h3 className={styles.fieldTitleInline}>데이터 기간</h3>
        <div className={styles.chipRow} role="radiogroup" aria-label="데이터 기간">
          {DATA_PERIODS.map((it, index) => {
            const active = settings.data_period === it.value
            return (
              <AiChoiceChip
                key={it.value}
                label={it.label}
                selected={active}
                disabled={disabled}
                role="radio"
                tabIndex={active ? 0 : -1}
                onSelect={() => onUpdate('data_period', it.value)}
                onKeyDown={(event) =>
                  moveRadio(event, index, periods, (value) => onUpdate('data_period', value))
                }
              />
            )
          })}
        </div>
      </div>

      <div className={styles.optionGroup} data-tour="ai-length">
        <h3 className={styles.fieldTitleInline}>피드백 길이</h3>
        <div className={styles.chipRow} role="radiogroup" aria-label="피드백 길이">
          {FEEDBACK_LENGTHS.map((it, index) => {
            const active = settings.feedback_length === it.value
            return (
              <AiChoiceChip
                key={it.value}
                label={it.label}
                selected={active}
                disabled={disabled}
                role="radio"
                tabIndex={active ? 0 : -1}
                onSelect={() => onUpdate('feedback_length', it.value)}
                onKeyDown={(event) =>
                  moveRadio(event, index, lengths, (value) => onUpdate('feedback_length', value))
                }
              />
            )
          })}
        </div>
      </div>

      <div className={styles.optionGroup} data-tour="ai-include">
        <div className={styles.includeTitleRow}>
          <h3 className={styles.fieldTitleInline}>필수 포함 내용</h3>
          <span className={styles.includeHint}>여러 개 고를 수 있어요 · 최소 1개</span>
        </div>
        <div className={styles.chipRow}>
          {INCLUDE_FIELDS.map((field) => {
            const active = Boolean(settings[field.key])
            return (
              <AiChoiceChip
                key={field.key}
                label={field.label}
                selected={active}
                disabled={disabled}
                onSelect={() => onUpdate(field.key, !active)}
              />
            )
          })}
        </div>
        {includeWarning ? <p className={styles.includeWarning}>{includeWarning}</p> : null}
      </div>
    </section>
  )
}
