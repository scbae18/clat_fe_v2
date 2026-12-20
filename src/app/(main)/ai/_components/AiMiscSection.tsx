'use client'

import type { AiSettings } from '@/services/aiSettings'
import * as styles from '../aiSettings.css'

type AiMiscSectionProps = {
  settings: AiSettings
  disabled?: boolean
  onUpdate: <K extends keyof AiSettings>(key: K, value: AiSettings[K]) => void
}

export function AiMiscSection({ settings, disabled = false, onUpdate }: AiMiscSectionProps) {
  return (
    <section
      className={`${styles.card}${disabled ? ` ${styles.sectionDisabled}` : ''}`}
      aria-disabled={disabled || undefined}
    >
      <h2 className={styles.sectionTitle}>기타 설정</h2>
      <div className={styles.emojiBlock}>
        <div className={styles.emojiLabelRow}>
          <h3 className={styles.fieldTitleInline}>이모지 사용</h3>
          <button
            type="button"
            className={`${styles.toggle} ${
              settings.include_emoji ? styles.toggleOn : styles.toggleOff
            }`}
            disabled={disabled}
            onClick={() => onUpdate('include_emoji', !settings.include_emoji)}
            aria-label="이모지 사용"
            aria-pressed={settings.include_emoji}
          >
            <span
              className={`${styles.toggleKnob} ${
                settings.include_emoji ? styles.toggleKnobOn : styles.toggleKnobOff
              }`}
            />
          </button>
        </div>
        <p className={styles.toggleHelp}>피드백에 이모지를 포함해요.</p>
      </div>
    </section>
  )
}
