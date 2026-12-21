const DISPLAYED_GRADE = /^(\d+)학년$/

/** 화면에 n학년으로 보이는 값만 다음 학년 문자열로 바꾼다. 그 외는 null. */
export function nextDisplayedGrade(grade: string | undefined): string | null {
  const trimmed = grade?.trim() ?? ''
  const match = DISPLAYED_GRADE.exec(trimmed)
  if (!match) return null
  const current = Number(match[1])
  if (!Number.isSafeInteger(current) || current < 0) return null
  return `${current + 1}학년`
}
