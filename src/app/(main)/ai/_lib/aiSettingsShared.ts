import type {
  AiDataPeriod,
  AiFeedbackLength,
  AiSettings,
  AiTonePreset,
} from '@/services/aiSettings'

export type TonePresetMeta = { value: AiTonePreset; label: string; helper: string; example: string }
export type DataPeriodMeta = { value: AiDataPeriod; label: string }
export type LengthMeta = { value: AiFeedbackLength; label: string }

export const TONE_PRESETS: TonePresetMeta[] = [
  {
    value: 'WARM',
    label: '따뜻하고 친근하게',
    helper: '잘한 점을 중심으로, 과제나 보완점도 부드럽게 녹여 전달해요.',
    example: '',
  },
  {
    value: 'ANALYTICAL',
    label: '꼼꼼하게 분석해서',
    helper: '성과와 데이터를 근거로 신뢰감 있게 전달해요.',
    example: '',
  },
  {
    value: 'CONCISE',
    label: '간결하게 핵심만',
    helper: "핵심만 짧게 담아, 바쁜 학부모도 한눈에 읽을 수 있어요. 문장 수는 '피드백 길이'에서 정해요.",
    example: '',
  },
  {
    value: 'CUSTOM',
    label: '직접 입력',
    helper: '나만의 말투와 예시를 적으면 AI가 따라 써요.',
    example: '',
  },
]

export const DATA_PERIODS: DataPeriodMeta[] = [
  { value: 'THIS_LESSON', label: '이번 수업만' },
  { value: 'RECENT_3', label: '최근 3회' },
  { value: 'RECENT_5', label: '최근 5회' },
  { value: 'RECENT_1MONTH', label: '최근 1개월' },
]

export const FEEDBACK_LENGTHS: LengthMeta[] = [
  { value: 'SHORT', label: '짧게 (1~2문장)' },
  { value: 'MEDIUM', label: '보통 (3~4문장)' },
  { value: 'LONG', label: '길게 (5문장 이상)' },
]

export const INCLUDE_FIELDS: Array<{ key: keyof AiSettings; label: string }> = [
  { key: 'include_improvement', label: '보완할 점' },
  { key: 'include_homework', label: '과제 · 수업 메모' },
  { key: 'include_attendance', label: '출결' },
  { key: 'include_score', label: '점수' },
  { key: 'include_praise', label: '칭찬 포인트' },
]

export const EMPTY_SETTINGS: AiSettings = {
  tone_preset: 'WARM',
  custom_tone_description: '',
  custom_tone_messages: '',
  data_period: 'THIS_LESSON',
  feedback_length: 'MEDIUM',
  include_score: true,
  include_homework: true,
  include_attendance: true,
  include_improvement: false,
  include_praise: true,
  include_emoji: true,
  feedback_mode: 'AUTO',
}

export function objectParticle(label: string): '을' | '를' {
  if (label === '칭찬 포인트') return '를'
  const last = [...label].at(-1) ?? ''
  const code = last.charCodeAt(0)
  if (code < 0xac00 || code > 0xd7a3) return '를'
  return (code - 0xac00) % 28 === 0 ? '를' : '을'
}

export function parseSampleMessages(input: string): string[] {
  return input
    .split('\n')
    .map((v) => v.trim())
    .filter((v) => v.length > 0)
}

export function extractApiErrorMessage(e: unknown, fallback: string): string {
  return (
    (e as { response?: { data?: { error?: { message?: string }; message?: string } } })?.response
      ?.data?.error?.message ||
    (e as { response?: { data?: { message?: string } } })?.response?.data?.message ||
    fallback
  )
}
