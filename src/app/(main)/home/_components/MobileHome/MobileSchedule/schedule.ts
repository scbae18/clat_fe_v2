import { CALENDAR_COLORS, type CalendarEvent, type CalendarEventColor } from '@/types/calendar'

export const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

export const VIEWS = [
  { id: 'day', label: '일' },
  { id: 'week', label: '주' },
  { id: 'month', label: '월' },
] as const

export type ScheduleView = (typeof VIEWS)[number]['id']

export function dateKey(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${m}-${d}`
}

export function parseKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
}

/** startDay: 0 일요일, 1 월요일 */
export function weekOf(date: Date, startDay: 0 | 1): Date[] {
  const start = addDays(date, -((date.getDay() - startDay + 7) % 7))
  return Array.from({ length: 7 }, (_, index) => addDays(start, index))
}

/** 일요일부터 시작하는 달력 칸. 그 달이 아닌 칸은 null. */
export function monthCells(date: Date): Array<Date | null> {
  const year = date.getFullYear()
  const month = date.getMonth()
  const lead = new Date(year, month, 1).getDay()
  const length = new Date(year, month + 1, 0).getDate()
  const total = Math.ceil((lead + length) / 7) * 7
  return Array.from({ length: total }, (_, index) => {
    const day = index - lead + 1
    return day >= 1 && day <= length ? new Date(year, month, day) : null
  })
}

/** 그 달과 앞뒤로 걸친 주까지 덮는 조회 범위 */
export function rangeAround(date: Date): { from: string; to: string } {
  const first = new Date(date.getFullYear(), date.getMonth(), 1)
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0)
  return { from: dateKey(addDays(first, -6)), to: dateKey(addDays(last, 6)) }
}

export function monthLabel(date: Date): string {
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월`
}

export function dayLabel(date: Date): string {
  return `${date.getMonth() + 1}월 ${date.getDate()}일 (${WEEKDAYS[date.getDay()]})`
}

export function fieldLabel(key: string): string {
  const date = parseKey(key)
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${date.getFullYear()}. ${pad(date.getMonth() + 1)}. ${pad(date.getDate())} (${WEEKDAYS[date.getDay()]})`
}

export function eventTitle(event: CalendarEvent): string {
  const index = event.body.indexOf('\n')
  return index < 0 ? event.body : event.body.slice(0, index)
}

export function eventNote(event: CalendarEvent): string {
  const index = event.body.indexOf('\n')
  return index < 0 ? '' : event.body.slice(index + 1).trim()
}

function audienceNames(event: CalendarEvent): string[] {
  const fromField = (event.audience ?? '').split('·').map((part) => part.trim()).filter(Boolean)
  if (fromField.length > 0) return fromField
  return [
    ...(event.classes ?? []).map((row) => row.class_name),
    ...event.students.map((row) => row.student_name),
  ].filter(Boolean)
}

export function eventAudience(event: CalendarEvent): string {
  const names = audienceNames(event)
  if (names.length < 3) return names.join(' ')
  return `${names[0]} ${names[1]} 외 ${names.length - 2}명`
}

export function eventAudienceFull(event: CalendarEvent): string {
  return audienceNames(event).join(', ')
}

export function targetSummary(names: string[]): string {
  if (names.length === 0) return '선택한 학생 없음'
  const shown = names.slice(0, 3).join(', ')
  return names.length <= 3 ? shown : `${shown} 외 ${names.length - 3}명`
}

export function tonesOf(events: CalendarEvent[]): CalendarEventColor[] {
  const tones = new Set(events.map((event) => event.color ?? 'lesson'))
  return CALENDAR_COLORS.map((item) => item.id).filter((id) => tones.has(id))
}

export function summaryOf(events: CalendarEvent[]): string {
  return `일정 ${events.length}개, 완료 ${events.filter((event) => event.done).length}개`
}
