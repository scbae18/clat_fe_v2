'use client'

import type { AiFeedbackMode, AiSettings } from '@/services/aiSettings'
import HelpCircleIcon from '@/assets/icons/icon-help-circle.svg'
import * as styles from '../aiSettings.css'
import { AiChoiceChip, moveRadio } from './AiChoiceChip'

const MODES: Array<{ value: AiFeedbackMode; label: string; help: string }> = [
  {
    value: 'AUTO',
    label: '자동',
    help: '수업 기록으로 AI가 글을 써요.',
  },
  {
    value: 'ASSIST',
    label: '다듬기',
    help: '적은 메모만 선생님 말투로 다듬어요. 없는 내용은 보태지 않아요.',
  },
  {
    value: 'MANUAL',
    label: '직접 쓰기',
    help: '선생님이 피드백 본문을 직접 써요.',
  },
]

type AiModeSectionProps = {
  settings: AiSettings
  onUpdate: <K extends keyof AiSettings>(key: K, value: AiSettings[K]) => void
}

export function AiModeSection({ settings, onUpdate }: AiModeSectionProps) {
  const current = MODES.find((mode) => mode.value === settings.feedback_mode) ?? MODES[0]
  const values = MODES.map((mode) => mode.value)
  return (
    <section className={styles.card}>
      <h2 className={styles.sectionTitle}>피드백 방식</h2>
      <div className={styles.optionGroup}>
        <div className={styles.chipRow} role="radiogroup" aria-label="피드백 방식">
          {MODES.map((mode, index) => {
            const active = settings.feedback_mode === mode.value
            return (
              <AiChoiceChip
                key={mode.value}
                label={mode.label}
                selected={active}
                role="radio"
                tabIndex={active ? 0 : -1}
                tour={`ai-mode-${mode.value}`}
                onSelect={() => onUpdate('feedback_mode', mode.value)}
                onKeyDown={(event) =>
                  moveRadio(event, index, values, (value) => onUpdate('feedback_mode', value))
                }
              />
            )
          })}
        </div>
        <p className={styles.modeHelp}>{current.help}</p>
        {settings.feedback_mode === 'MANUAL' ? (
          <div className={styles.infoBox}>
            <HelpCircleIcon className={styles.infoIcon} aria-hidden="true" />
            <p className={styles.infoText}>
              직접 쓰기에서는 AI가 글을 쓰지 않아서, 아래 &apos;피드백 톤&apos;과 &apos;피드백 생성 기준&apos;은
              쓰이지 않아요. &apos;자동&apos;이나 &apos;다듬기&apos;를 고르면 다시 쓸 수 있어요.
            </p>
          </div>
        ) : null}
      </div>
    </section>
  )
}
