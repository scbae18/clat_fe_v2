'use client'

import { useId } from 'react'
import { MobileChip, MobileNotice, MobilePillButton } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import type { AiFeedbackMode, AiSettings } from '@/services/aiSettings'
import {
  ToolsGroup,
  ToolsLead,
  ToolsPanel,
  ToolsScreen,
  ToolsToggle,
} from '@/app/(main)/tools/_components/MobileTools/MobileTools'
import * as tools from '@/app/(main)/tools/_components/MobileTools/MobileTools.css'
import type { useAiSettingsForm } from '../_hooks/useAiSettingsForm'
import { DATA_PERIODS, FEEDBACK_LENGTHS, INCLUDE_FIELDS, TONE_PRESETS, objectParticle } from '../_lib/aiSettingsShared'
import * as styles from './MobileAiSettings.css'

const MODES: Array<{ value: AiFeedbackMode; label: string; help: string }> = [
  { value: 'AUTO', label: '자동 작성', help: '수업 기록으로 AI가 글을 써요.' },
  {
    value: 'ASSIST',
    label: '다듬기',
    help: '선생님이 적은 메모를 AI가 문장으로 다듬어요. 적지 않은 내용은 만들지 않아요.',
  },
  { value: 'MANUAL', label: '직접 쓰기', help: '선생님이 피드백 본문을 직접 써요.' },
]

const INCLUDES: Array<{ key: keyof AiSettings; label: string }> = [
  { key: 'include_praise', label: '잘한 점' },
  { key: 'include_improvement', label: '보완할 점' },
  { key: 'include_homework', label: '과제 · 수업 메모' },
  { key: 'include_attendance', label: '출결' },
  { key: 'include_score', label: '점수' },
]

function mobileWarning(warning: string) {
  return INCLUDES.reduce((text, field) => {
    const before = INCLUDE_FIELDS.find((item) => item.key === field.key)?.label
    if (!before || before === field.label) return text
    return text.replace(`'${before}'${objectParticle(before)}`, `'${field.label}'${objectParticle(field.label)}`)
  }, warning)
}

function Choices<T extends string>({
  label,
  options,
  value,
  disabled,
  tourPrefix,
  onChange,
}: {
  label: string
  options: Array<{ value: T; label: string }>
  value: T
  disabled?: boolean
  tourPrefix?: string
  onChange: (value: T) => void
}) {
  return (
    <div className={tools.chips} role="group" aria-label={label}>
      {options.map((option) => (
        <MobileChip
          key={option.value}
          large
          on={option.value === value}
          disabled={disabled}
          data-tour={tourPrefix ? `${tourPrefix}${option.value}` : undefined}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </MobileChip>
      ))}
    </div>
  )
}

function CountedText({
  label,
  hint,
  value,
  max,
  placeholder,
  disabled,
  onChange,
}: {
  label: string
  hint?: string
  value: string
  max: number
  placeholder: string
  disabled: boolean
  onChange: (value: string) => void
}) {
  const id = useId()
  return (
    <ToolsGroup label={label} hint={hint} htmlFor={id}>
      <textarea
        id={id}
        className={tools.textarea}
        value={value}
        maxLength={max}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
      <span className={tools.count}>
        {value.length.toLocaleString('ko-KR')} / {max.toLocaleString('ko-KR')}
      </span>
    </ToolsGroup>
  )
}

export default function MobileAiSettings({ form }: { form: ReturnType<typeof useAiSettingsForm> }) {
  const { settings, updateSetting, preview } = form
  const mode = MODES.find((item) => item.value === settings.feedback_mode) ?? MODES[0]
  const locked = settings.feedback_mode === 'MANUAL'

  return (
    <ToolsScreen
      title="AI 조교"
      actions={
        form.loading ? null : (
          <MobilePillButton
            primary
            disabled={!form.dirty || form.saving}
            data-tour="ai-save"
            onClick={() => void form.onSave()}
          >
            {form.saving ? '저장 중...' : '저장'}
          </MobilePillButton>
        )
      }
    >
      <ToolsLead>{'AI가 쓰는 학생별 피드백의 방식과 말투를 정해요.\n모든 반에 똑같이 적용돼요.'}</ToolsLead>
      {form.loading ? null : (
        <div className={tools.stack}>
          <ToolsPanel title="피드백 방식">
            <ToolsGroup label="방식">
              <Choices
                label="피드백 방식"
                options={MODES}
                value={settings.feedback_mode}
                tourPrefix="ai-mode-"
                onChange={(value) => updateSetting('feedback_mode', value)}
              />
            </ToolsGroup>
            <p className={tools.hint}>{`${mode.label}: ${mode.help}`}</p>
            {locked ? (
              <MobileNotice tone="gray">
                직접 쓰기에서는 AI가 글을 쓰지 않아서, 아래 &apos;피드백 톤&apos;과 &apos;피드백 생성 기준&apos;은 쓰이지
                않아요. &apos;자동 작성&apos;이나 &apos;다듬기&apos;를 고르면 다시 쓸 수 있어요.
              </MobileNotice>
            ) : null}
          </ToolsPanel>

          <ToolsPanel title="피드백 톤" locked={locked} tour="ai-tone">
            <ToolsGroup label="톤">
              <Choices
                label="톤"
                options={TONE_PRESETS}
                value={settings.tone_preset}
                disabled={locked}
                onChange={(value) => updateSetting('tone_preset', value)}
              />
            </ToolsGroup>
            {settings.tone_preset === 'CUSTOM' ? (
              <>
                <p className={tools.hint}>{form.selectedPreset.helper}</p>
                <CountedText
                  label="나만의 말투 설명"
                  value={settings.custom_tone_description ?? ''}
                  max={300}
                  disabled={locked}
                  placeholder="예: 존댓말로 쓰고, 칭찬을 먼저 한 뒤 과제와 보완할 점은 짧게 알려 주세요."
                  onChange={(value) => updateSetting('custom_tone_description', value)}
                />
                <CountedText
                  label="예시 메시지"
                  hint="줄바꿈으로 여러 개 넣을 수 있어요"
                  value={settings.custom_tone_messages ?? ''}
                  max={1000}
                  disabled={locked}
                  placeholder="예: 오늘 집중력이 정말 좋았어요! 숙제만 조금 더 챙겨 오면 완벽해요."
                  onChange={(value) => updateSetting('custom_tone_messages', value)}
                />
              </>
            ) : null}
            <div className={tools.box}>
              <p className={tools.boxTitle}>예시 피드백</p>
              <p className={tools.boxText} data-muted={preview.placeholder} aria-live="polite">
                {preview.text}
              </p>
            </div>
          </ToolsPanel>

          <ToolsPanel title="피드백 생성 기준" locked={locked}>
            <ToolsGroup label="데이터 기간" tour="ai-period">
              <Choices
                label="데이터 기간"
                options={DATA_PERIODS}
                value={settings.data_period}
                disabled={locked}
                onChange={(value) => updateSetting('data_period', value)}
              />
            </ToolsGroup>
            <ToolsGroup label="피드백 길이" tour="ai-length">
              <Choices
                label="피드백 길이"
                options={FEEDBACK_LENGTHS}
                value={settings.feedback_length}
                disabled={locked}
                onChange={(value) => updateSetting('feedback_length', value)}
              />
            </ToolsGroup>
            <ToolsGroup label="꼭 넣을 내용" hint="여러 개 고를 수 있어요" tour="ai-include">
              <div className={tools.chips} role="group" aria-label="꼭 넣을 내용">
                {INCLUDES.map((field) => {
                  const on = Boolean(settings[field.key])
                  return (
                    <MobileChip
                      key={field.key}
                      large
                      on={on}
                      disabled={locked}
                      onClick={() => updateSetting(field.key, !on)}
                    >
                      {field.label}
                    </MobileChip>
                  )
                })}
              </div>
              {form.includeWarning ? (
                <p className={kit.error} role="alert">
                  {mobileWarning(form.includeWarning)}
                </p>
              ) : null}
            </ToolsGroup>
          </ToolsPanel>

          <ToolsPanel title="기타 설정" gap="md" locked={locked}>
            <div className={tools.itemCopy}>
              <div className={styles.switchRow}>
                <span className={tools.itemName}>이모티콘 사용</span>
                <ToolsToggle
                  on={settings.include_emoji}
                  label="이모티콘 사용"
                  disabled={locked}
                  onChange={() => updateSetting('include_emoji', !settings.include_emoji)}
                />
              </div>
              <span className={tools.itemDesc}>피드백 문장에 이모티콘을 넣어요.</span>
            </div>
          </ToolsPanel>
        </div>
      )}
    </ToolsScreen>
  )
}
