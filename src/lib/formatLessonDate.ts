import { format, parseISO, isValid } from 'date-fns'
import { ko } from 'date-fns/locale'

/** 수업 날짜 문자열(YYYY-MM-DD 등)을 카드·목록용 한글 표기로 */
export function formatLessonDateKo(raw: string): string {
  return formatLessonDate(raw, 'M월 d일 (E)')
}

/** 학생·학부모 문자 수업일. `2026-12-09` → `12월 9일(수)` */
export function formatParentMessageDate(raw: string): string {
  return formatLessonDate(raw, 'M월 d일(E)')
}

function formatLessonDate(raw: string, pattern: string): string {
  const s = raw?.trim()
  if (!s) return raw ?? ''
  try {
    const iso = s.includes('T') ? s : `${s}T12:00:00`
    const d = parseISO(iso)
    if (!isValid(d)) return raw
    return format(d, pattern, { locale: ko })
  } catch {
    return raw
  }
}
