import { useEffect, useMemo, useRef, useState } from 'react'

import useToast from '@/hooks/useToast'
import { reportTutorialAction } from '@/features/tutorial/tutorialEvents'
import { aiSettingsService, type AiSettings } from '@/services/aiSettings'

import {
  EMPTY_SETTINGS,
  INCLUDE_FIELDS,
  TONE_PRESETS,
  extractApiErrorMessage,
  objectParticle,
  parseSampleMessages,
} from '../_lib/aiSettingsShared'
import { CUSTOM_SAMPLE_PLACEHOLDER, presetSample, stripPreviewEmoji } from '../_lib/sampleFeedback'

const TONE_DESCRIPTION_MAX = 300
const TONE_MESSAGES_MAX = 1000

function settingsSnapshot(settings: AiSettings): string {
  return JSON.stringify({
    tone_preset: settings.tone_preset,
    custom_tone_description: (settings.custom_tone_description ?? '').trim(),
    custom_tone_messages: (settings.custom_tone_messages ?? '').trim(),
    data_period: settings.data_period,
    feedback_length: settings.feedback_length,
    include_score: Boolean(settings.include_score),
    include_homework: Boolean(settings.include_homework),
    include_attendance: Boolean(settings.include_attendance),
    include_improvement: Boolean(settings.include_improvement),
    include_praise: Boolean(settings.include_praise),
    include_emoji: Boolean(settings.include_emoji),
    feedback_mode: settings.feedback_mode ?? 'AUTO',
  })
}

export function useAiSettingsForm() {
  const { success, error } = useToast()
  const errorRef = useRef(error)
  errorRef.current = error
  const [settings, setSettings] = useState<AiSettings>(EMPTY_SETTINGS)
  const [sampleFeedback, setSampleFeedback] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [includeWarning, setIncludeWarning] = useState<string | null>(null)
  const [savedSnapshot, setSavedSnapshot] = useState<string | null>(null)
  const analyzeSeq = useRef(0)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const data = await aiSettingsService.getSettings()
        if (cancelled) return
        const loaded = {
          ...EMPTY_SETTINGS,
          ...data,
          custom_tone_description: data.custom_tone_description ?? '',
          custom_tone_messages: data.custom_tone_messages ?? '',
          include_emoji: data.include_emoji ?? true,
          feedback_mode: data.feedback_mode ?? 'AUTO',
        }
        setSettings(loaded)
        setSavedSnapshot(settingsSnapshot(loaded))
      } catch {
        if (!cancelled) error('AI 피드백 설정을 불러오지 못했어요.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
    // useToast() returns new function refs each render; [error] would refetch and reset form state.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- load settings once on mount
  }, [])

  const selectedPreset = useMemo(
    () => TONE_PRESETS.find((p) => p.value === settings.tone_preset) ?? TONE_PRESETS[0],
    [settings.tone_preset],
  )

  const preview = useMemo(() => {
    if (settings.tone_preset === 'CUSTOM') {
      const hasInput = Boolean(
        (settings.custom_tone_description ?? '').trim() ||
          (settings.custom_tone_messages ?? '').trim(),
      )
      if (!hasInput) return { text: CUSTOM_SAMPLE_PLACEHOLDER, placeholder: true }
      const text = settings.include_emoji ? sampleFeedback : stripPreviewEmoji(sampleFeedback)
      if (!text) return { text: analyzing ? '말투를 확인하고 있어요.' : CUSTOM_SAMPLE_PLACEHOLDER, placeholder: true }
      return { text, placeholder: false }
    }
    return {
      text: presetSample(settings.tone_preset, settings.feedback_length, settings.include_emoji),
      placeholder: false,
    }
  }, [
    analyzing,
    sampleFeedback,
    settings.custom_tone_description,
    settings.custom_tone_messages,
    settings.feedback_length,
    settings.include_emoji,
    settings.tone_preset,
  ])

  useEffect(() => {
    if (settings.tone_preset !== 'CUSTOM') return
    const toneDescription = (settings.custom_tone_description ?? '').trim()
    const sampleMessages = parseSampleMessages(settings.custom_tone_messages ?? '')
    if (!toneDescription && sampleMessages.length === 0) {
      setSampleFeedback('')
      setAnalyzing(false)
      return
    }
    const seq = analyzeSeq.current + 1
    analyzeSeq.current = seq
    const timer = window.setTimeout(() => {
      setAnalyzing(true)
      void aiSettingsService
        .analyzeTone({
          tone_description: toneDescription || undefined,
          sample_messages: sampleMessages.length ? sampleMessages : undefined,
          include_emoji: settings.include_emoji,
          feedback_length: settings.feedback_length,
        })
        .then((res) => {
          if (analyzeSeq.current !== seq) return
          setSampleFeedback(res.sample_feedback ?? '')
        })
        .catch((e: unknown) => {
          if (analyzeSeq.current !== seq) return
          setSampleFeedback('')
          errorRef.current(extractApiErrorMessage(e, '말투 예시를 만들지 못했어요.'))
        })
        .finally(() => {
          if (analyzeSeq.current === seq) setAnalyzing(false)
        })
    }, 700)
    return () => window.clearTimeout(timer)
  }, [
    settings.custom_tone_description,
    settings.custom_tone_messages,
    settings.feedback_length,
    settings.include_emoji,
    settings.tone_preset,
  ])

  const updateSetting = <K extends keyof AiSettings>(key: K, value: AiSettings[K]) => {
    if (key === 'custom_tone_description' && typeof value === 'string') {
      value = value.slice(0, TONE_DESCRIPTION_MAX) as AiSettings[K]
    }
    if (key === 'custom_tone_messages' && typeof value === 'string') {
      value = value.slice(0, TONE_MESSAGES_MAX) as AiSettings[K]
    }
    if (INCLUDE_FIELDS.some((field) => field.key === key) && value === false) {
      const remaining = INCLUDE_FIELDS.filter((field) => field.key !== key && Boolean(settings[field.key]))
      if (remaining.length === 0) {
        const label = INCLUDE_FIELDS.find((field) => field.key === key)?.label ?? '이 항목'
        setIncludeWarning(
          `최소 1개는 골라야 해요. 다른 항목을 먼저 고른 뒤 '${label}'${objectParticle(label)} 끌 수 있어요.`,
        )
        return
      }
    }
    setIncludeWarning(null)
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const onSave = async () => {
    const includeAny = INCLUDE_FIELDS.some((field) => Boolean(settings[field.key]))
    if (!includeAny) {
      error('필수 포함 내용은 최소 1개 이상 선택해 주세요.')
      return
    }
    setSaving(true)
    try {
      const saved = await aiSettingsService.putSettings({
        tone_preset: settings.tone_preset,
        custom_tone_description: settings.custom_tone_description?.trim() || null,
        custom_tone_messages: settings.custom_tone_messages?.trim() || null,
        data_period: settings.data_period,
        feedback_length: settings.feedback_length,
        include_score: settings.include_score,
        include_homework: settings.include_homework,
        include_attendance: settings.include_attendance,
        include_improvement: settings.include_improvement,
        include_praise: settings.include_praise,
        include_emoji: settings.include_emoji,
        feedback_mode: settings.feedback_mode,
      })
      const next = {
        ...saved,
        custom_tone_description: saved.custom_tone_description ?? '',
        custom_tone_messages: saved.custom_tone_messages ?? '',
        include_emoji: saved.include_emoji ?? true,
        feedback_mode: saved.feedback_mode ?? 'AUTO',
      }
      setSettings(next)
      setSavedSnapshot(settingsSnapshot(next))
      success('AI 피드백 설정을 저장했어요.')
      reportTutorialAction('ai-save')
    } catch (e: unknown) {
      error(extractApiErrorMessage(e, '저장에 실패했어요.'))
    } finally {
      setSaving(false)
    }
  }

  const dirty = savedSnapshot !== null && settingsSnapshot(settings) !== savedSnapshot

  return {
    settings,
    preview,
    loading,
    saving,
    dirty,
    analyzing,
    includeWarning,
    selectedPreset,
    updateSetting,
    onSave,
  }
}
