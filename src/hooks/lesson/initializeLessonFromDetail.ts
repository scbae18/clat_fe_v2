import type { LessonStudent } from '@/types/lessonStudent'
import type { LessonDetail, LessonItemDetail } from '@/services/lesson'
import type { Student } from '@/types/student'
import { itemRef, studentCellKey } from '@/lib/lessonItemRef'
import { parseAttendanceValue } from '@/lib/attendanceLabels'

export function buildCommonValuesFromDetail(data: LessonDetail): Record<string, string> {
  const commonValues: Record<string, string> = {}
  data.common_data.forEach((item) => {
    const source = item.source ?? (item.adhoc_item_id != null ? 'adhoc' : 'template')
    const id = item.adhoc_item_id ?? item.template_item_id!
    commonValues[itemRef(source, id)] = item.value ?? ''
  })
  return commonValues
}

/** Map API lesson + class roster → student table rows (sorted by name). */
export function buildStudentsFromDetail(
  data: LessonDetail,
  classStudents: Student[],
): LessonStudent[] {
  const individualItems = data.items.filter(
    (i) => !i.is_common && i.item_type !== 'ATTENDANCE',
  )
  const attendanceItems = data.items.filter((i) => i.item_type === 'ATTENDANCE')

  const nameMap = new Map(classStudents.map((s) => [s.id, s.name]))
  const phoneMap = new Map(classStudents.map((s) => [s.id, s.phone ?? '']))
  const lockedIds = new Set([
    ...(data.locked_student_ids ?? []),
    ...classStudents.filter((student) => student.locked).map((student) => student.id),
  ])
  const apiNameMap = new Map(
    data.student_data.map((sd) => [sd.student_id, sd.student_name ?? '']),
  )
  const guestNameMap = new Map(
    (data.guest_students ?? []).map((g) => [g.student_id, g.student_name]),
  )

  const excluded = new Set(data.excluded_student_ids ?? [])
  const seen = new Set<number>()
  const baseStudentIds: number[] = []
  const membershipIds =
    data.roster_student_ids ??
    [
      ...classStudents.map((s) => s.id),
      ...(data.guest_students ?? []).map((g) => g.student_id),
      ...data.student_data.map((sd) => sd.student_id),
    ]
  for (const id of membershipIds) {
    if (seen.has(id) || excluded.has(id)) continue
    seen.add(id)
    baseStudentIds.push(id)
  }

  const students: LessonStudent[] = baseStudentIds.map((studentId) => {
    const sd = data.student_data.find((row) => row.student_id === studentId)
    const sdItems = sd?.items ?? []

    const attendanceItem =
      attendanceItems.find((ai) => sdItems.some((si) => si.template_item_id === ai.id)) ??
      attendanceItems[0]

    const attendanceRaw = attendanceItem
      ? (sdItems.find((si) => si.template_item_id === attendanceItem.id)?.value ?? null)
      : null
    const attendance: LessonStudent['attendance'] = parseAttendanceValue(attendanceRaw)

    return {
      id: studentId,
      name: nameMap.get(studentId) ?? guestNameMap.get(studentId) ?? apiNameMap.get(studentId) ?? '',
      phone: phoneMap.has(studentId) ? phoneMap.get(studentId) : undefined,
      locked: lockedIds.has(studentId),
      attendance,
      items: individualItems.map((item) => {
        const existing = sdItems.find((si) => {
          const siSource = si.source ?? (si.adhoc_item_id != null ? 'adhoc' : 'template')
          const siId = si.adhoc_item_id ?? si.template_item_id!
          return (item.source ?? 'template') === siSource && item.id === siId
        })
        return {
          item_id: item.id,
          source: item.source ?? 'template',
          value: existing?.value ?? '',
          is_completed:
            typeof existing?.is_completed === 'boolean' ? existing.is_completed : null,
        }
      }),
    }
  })

  students.sort((a, b) => a.name.localeCompare(b.name, 'ko'))
  return students
}

type DirtySnapshot = {
  cells: Set<string>
  common: Set<string>
}

export function mergePolledLessonState(args: {
  prevLesson: LessonDetail
  prevCommon: Record<string, string>
  prevStudents: LessonStudent[]
  nextDetail: LessonDetail
  dirty: DirtySnapshot
}): {
  lesson: LessonDetail
  commonValues: Record<string, string>
  students: LessonStudent[]
} {
  const { prevLesson, prevCommon, prevStudents, nextDetail, dirty } = args
  const attendanceItem = nextDetail.items.find((i) => i.item_type === 'ATTENDANCE')
  const nameSource: Student[] = prevStudents.map((s) => ({
    id: s.id,
    name: s.name,
    phone: s.phone ?? '',
    parent_phone: '',
    parent_phone_2: '',
    classes: [],
    completion_rate: 0,
    total_incomplete_items: 0,
    locked: s.locked,
  }))
  const nextStudents = buildStudentsFromDetail(nextDetail, nameSource)
  const prevById = new Map(prevStudents.map((s) => [s.id, s]))

  const students = nextStudents.map((student) => {
    const prev = prevById.get(student.id)
    if (!prev) return student
    const attKey =
      attendanceItem != null
        ? studentCellKey(student.id, attendanceItem.source ?? 'template', attendanceItem.id)
        : null
    const attendance =
      attKey && dirty.cells.has(attKey) ? prev.attendance : student.attendance
    return {
      ...student,
      phone: student.phone ?? prev.phone,
      attendance,
      items: student.items.map((item) => {
        const key = studentCellKey(student.id, item.source, item.item_id)
        if (!dirty.cells.has(key)) return item
        const prevItem = prev.items.find(
          (p) => p.source === item.source && p.item_id === item.item_id,
        )
        return prevItem ?? item
      }),
    }
  })

  const nextCommon = buildCommonValuesFromDetail(nextDetail)
  const commonValues = { ...nextCommon }
  for (const ref of dirty.common) {
    if (ref in prevCommon) commonValues[ref] = prevCommon[ref]
  }

  return {
    lesson: { ...nextDetail, items: nextDetail.items.length ? nextDetail.items : prevLesson.items },
    commonValues,
    students,
  }
}

export function createEmptyLessonStudent(
  id: number,
  name: string,
  lessonItems: LessonItemDetail[],
  phone?: string,
): LessonStudent {
  const individualItems = lessonItems.filter(
    (i) => !i.is_common && i.item_type !== 'ATTENDANCE',
  )
  return {
    id,
    name,
    phone,
    attendance: null,
    items: individualItems.map((item) => ({
      item_id: item.id,
      source: item.source ?? 'template',
      value: '',
      is_completed: null,
    })),
  }
}
