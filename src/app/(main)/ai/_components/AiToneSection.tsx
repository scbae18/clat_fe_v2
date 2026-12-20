'use client'

import type { AiSettings } from '@/services/aiSettings'
import * as styles from '../aiSettings.css'
import { TONE_PRESETS, type TonePresetMeta } from '../_lib/aiSettingsShared'
import { AiChoiceChip, moveRadio } from './AiChoiceChip'

type AiToneSectionProps = {
  settings: AiSettings
  selectedPreset: TonePresetMeta
  preview: { text: string; placeholder: boolean }
  disabled?: boolean
  onUpdate: <K extends keyof AiSettings>(key: K, value: AiSettings[K]) => void
}

function formatCount(value: number): string {
  return value.toLocaleString('ko-KR')
}

export function AiToneSection({
  settings,
  selectedPreset,
  preview,
  disabled = false,
  onUpdate,
}: AiToneSectionProps) {
  const values = TONE_PRESETS.map((preset) => preset.value)
  const description = settings.custom_tone_description ?? ''
  const messages = settings.custom_tone_messages ?? ''
  return (
    <section
      className={`${styles.card}${disabled ? ` ${styles.sectionDisabled}` : ''}`}
      data-tour="ai-tone"
      aria-disabled={disabled || undefined}
    >
      <h2 className={styles.sectionTitle}>피드백 톤</h2>

      <div className={styles.optionGroup}>
        <h3 className={styles.fieldTitleInline}>톤</h3>
        <div className={styles.chipRow} role="radiogroup" aria-label="톤">
          {TONE_PRESETS.map((preset, index) => {
            const active = settings.tone_preset === preset.value
            return (
              <AiChoiceChip
                key={preset.value}
                label={preset.label}
                selected={active}
                disabled={disabled}
                role="radio"
                tabIndex={active ? 0 : -1}
                onSelect={() => onUpdate('tone_preset', preset.value)}
                onKeyDown={(event) =>
                  moveRadio(event, index, values, (value) => onUpdate('tone_preset', value))
                }
              />
            )
          })}
        </div>
        <p className={styles.presetHelper}>{selectedPreset.helper}</p>
      </div>

      {settings.tone_preset === 'CUSTOM' && (
        <div className={styles.customWrap}>
          <div className={styles.field}>
            <strong className={styles.customLabel}>나만의 말투 설명</strong>
            <div className={styles.countField}>
              <textarea
                className={`${styles.textarea} ${styles.textareaDescription}`}
                value={description}
                maxLength={300}
                disabled={disabled}
                placeholder="예: 존댓말로 쓰고, 칭찬을 먼저 한 뒤 과제와 보완할 점은 짧게 알려 주세요."
                onChange={(e) => onUpdate('custom_tone_description', e.target.value)}
              />
              <span className={styles.charCount}>{formatCount(description.length)} / 300</span>
            </div>
          </div>
          <div className={styles.field}>
            <div className={styles.customLabelRow}>
              <strong className={styles.customLabel}>예시 메시지</strong>
              <span className={styles.customHint}>줄바꿈으로 여러 개 넣을 수 있어요</span>
            </div>
            <div className={styles.countField}>
              <textarea
                className={`${styles.textarea} ${styles.textareaMessages}`}
                value={messages}
                maxLength={1000}
                disabled={disabled}
                placeholder="예: 오늘 집중력이 정말 좋았어요! 숙제만 조금 더 챙겨 오면 완벽해요."
                onChange={(e) => onUpdate('custom_tone_messages', e.target.value)}
              />
              <span className={styles.charCount}>{formatCount(messages.length)} / 1,000</span>
            </div>
          </div>
        </div>
      )}

      <div className={styles.optionGroup}>
        <h3 className={styles.fieldTitleInline}>예시 피드백</h3>
        <div className={`${styles.sampleBox}${preview.placeholder ? ` ${styles.samplePlaceholder}` : ''}`}>
          {preview.text}
        </div>
      </div>
    </section>
  )
}
