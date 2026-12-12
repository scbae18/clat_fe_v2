import { normalizeKoreanMobile } from '@/lib/phone'

const EMPTY_PHONE_HINT = '번호가 비어있으면 알림톡을 받을 수 없어요.'
const INVALID_PHONE_HINT = '번호를 올바르게 입력해주세요.'

export type PhoneHintKind = 'student' | 'parent'

type PhoneRosterStudent = {
  id: number
  name: string
  phone: string
  parent_phone: string
  parent_phone_2?: string
}

/** 비어 있음, 형식 오류, 다른 학생과 같은 번호를 서로 다른 안내로 나눈다. */
export function phoneFieldHint(
  value: string,
  kind: PhoneHintKind,
  students: PhoneRosterStudent[],
  excludeStudentId?: number,
): string | null {
  if (!value.trim()) return EMPTY_PHONE_HINT

  const normalized = normalizeKoreanMobile(value)
  // 010으로 시작해도 전체 11자리가 아니면 형식 안내를 보여 준다.
  if (!normalized) return INVALID_PHONE_HINT

  const target = normalized.replace(/\D/g, '')
  const name = students
    .filter((student) => student.id !== excludeStudentId)
    .filter((student) =>
      [student.phone, student.parent_phone, student.parent_phone_2 ?? ''].some(
        (phone) => normalizeKoreanMobile(phone)?.replace(/\D/g, '') === target,
      ),
    )
    .map((student) => student.name.trim())
    .filter((studentName) => studentName.length > 0)
    .sort((a, b) => a.localeCompare(b, 'ko'))[0]

  if (!name) return null
  if (kind === 'parent') {
    return `${name} 학생과 같은 번호예요. 형제자매라면 그대로 추가해도 돼요.`
  }
  return `${name} 학생과 같은 번호예요.`
}
