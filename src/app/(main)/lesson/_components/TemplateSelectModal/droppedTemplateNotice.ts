import { splitColumnNote } from '@/lib/columnNote'
import { itemRef, type ItemSource } from '@/lib/lessonItemRef'
import { isScoreUnanswered } from '@/lib/lessonScore'
import type { LessonItemDetail } from '@/services/lesson'
import type { TemplateItemDetail } from '@/services/template'
import type { LessonStudent } from '@/types/lessonStudent'

/**
 * 백엔드 lesson-template-switch 와 같은 키.
 * 출결은 유형만, 나머지는 공통 여부·유형·이름.
 */
function templateSwitchKey(item: {
  name: string
  itemType: string
  isCommon: boolean
}): string {
  if (item.itemType === 'ATTENDANCE') return 'ATTENDANCE'
  return `${item.isCommon ? '1' : '0'}\u0000${item.itemType}\u0000${item.name.trim()}`
}

type Source = {
  source: ItemSource
  id: number
  name: string
  itemType: string
  isCommon: boolean
}

function optionLabels(item: TemplateItemDetail): string[] {
  const raw = (item.options ?? []) as Array<string | { label?: string }>
  return raw.map((option) => (typeof option === 'string' ? option : option.label ?? ''))
}

function selectChoiceFits(value: string, labels: string[]): boolean {
  const choice = splitColumnNote(value).value.trim()
  if (!choice) return true
  return labels.some((label) => label.trim() === choice)
}

function studentCellFilled(
  itemType: string,
  value: string,
  isCompleted: boolean | null | undefined,
): boolean {
  if (itemType === 'COMPLETE') return isCompleted != null
  if (itemType === 'SCORE' || itemType === 'NUMBER') return !isScoreUnanswered(value)
  if (itemType === 'TEXT' || itemType === 'SELECT') return splitColumnNote(value).value.trim() !== ''
  return value.trim() !== ''
}

function collectDroppedSources(args: {
  current: TemplateItemDetail[]
  next: TemplateItemDetail[]
  items: LessonItemDetail[]
}): Source[] {
  const currentItems = [...args.current].sort((a, b) => a.sort_order - b.sort_order)
  const adhocItems = args.items
    .filter((item) => (item.source ?? 'template') === 'adhoc')
    .sort((a, b) => a.sort_order - b.sort_order)
  const sources: Source[] = [
    ...currentItems.map((item) => ({
      source: 'template' as const,
      id: item.id,
      name: item.name,
      itemType: item.item_type,
      isCommon: item.is_common,
    })),
    ...adhocItems.map((item) => ({
      source: 'adhoc' as const,
      id: item.id,
      name: item.name,
      itemType: item.item_type,
      isCommon: item.is_common,
    })),
  ]

  const queues = new Map<string, TemplateItemDetail[]>()
  for (const item of [...args.next].sort((a, b) => a.sort_order - b.sort_order)) {
    const key = templateSwitchKey({
      name: item.name,
      itemType: item.item_type,
      isCommon: item.is_common,
    })
    const queue = queues.get(key)
    if (queue) queue.push(item)
    else queues.set(key, [item])
  }

  const dropped: Source[] = []
  for (const source of sources) {
    const target = queues
      .get(templateSwitchKey(source))
      ?.shift()
    if (!target) dropped.push(source)
  }
  return dropped
}

/** 새 템플릿에 남는 선택형 중, 선택지에 없는 값이 있는 항목. */
function lostSelectNames(args: {
  current: TemplateItemDetail[]
  next: TemplateItemDetail[]
  items: LessonItemDetail[]
  commonValues: Record<string, string>
  students: LessonStudent[]
}): string[] {
  const currentItems = [...args.current].sort((a, b) => a.sort_order - b.sort_order)
  const adhocItems = args.items
    .filter((item) => (item.source ?? 'template') === 'adhoc')
    .sort((a, b) => a.sort_order - b.sort_order)
  const sources: Source[] = [
    ...currentItems.map((item) => ({
      source: 'template' as const,
      id: item.id,
      name: item.name,
      itemType: item.item_type,
      isCommon: item.is_common,
    })),
    ...adhocItems.map((item) => ({
      source: 'adhoc' as const,
      id: item.id,
      name: item.name,
      itemType: item.item_type,
      isCommon: item.is_common,
    })),
  ]

  const queues = new Map<string, TemplateItemDetail[]>()
  for (const item of [...args.next].sort((a, b) => a.sort_order - b.sort_order)) {
    const key = templateSwitchKey({
      name: item.name,
      itemType: item.item_type,
      isCommon: item.is_common,
    })
    const queue = queues.get(key)
    if (queue) queue.push(item)
    else queues.set(key, [item])
  }

  const names: string[] = []
  for (const source of sources) {
    const target = queues.get(templateSwitchKey(source))?.shift()
    if (!target || source.itemType !== 'SELECT') continue
    const labels = optionLabels(target)
    if (source.isCommon) {
      const raw = args.commonValues[itemRef(source.source, source.id)] ?? ''
      if (!selectChoiceFits(raw, labels)) names.push(source.name.trim())
      continue
    }
    const lost = args.students.some((student) => {
      const cell = student.items.find(
        (row) => row.source === source.source && row.item_id === source.id,
      )
      return cell ? !selectChoiceFits(cell.value, labels) : false
    })
    if (lost) names.push(source.name.trim())
  }
  return names.filter((name, index) => name !== '' && names.indexOf(name) === index)
}

/** 현재 템플릿 칩 중 새 템플릿에 남지 않는 항목. 출결 칩은 없다. */
export function droppedCurrentTemplateIds(args: {
  current: TemplateItemDetail[]
  next: TemplateItemDetail[]
  items: LessonItemDetail[]
}): number[] {
  return collectDroppedSources(args)
    .filter((item) => item.source === 'template' && item.itemType !== 'ATTENDANCE')
    .map((item) => item.id)
}

export function droppedTemplateNotice(args: {
  current: TemplateItemDetail[]
  next: TemplateItemDetail[]
  items: LessonItemDetail[]
  commonValues: Record<string, string>
  students: LessonStudent[]
}): { title: string; detail: string | null } | null {
  const dropped = collectDroppedSources(args)
  const lost = lostSelectNames(args)
  const choiceLine =
    lost.length > 0 ? `${lost.map((name) => `[${name}]`).join(', ')} 항목의 선택 내용이 빠져요.` : null

  const names = dropped.map((item) => item.name.trim()).filter((name) => name !== '')
  const uniqueNames = names.filter((name, index) => names.indexOf(name) === index)
  if (uniqueNames.length === 0) {
    return choiceLine ? { title: choiceLine, detail: null } : null
  }

  const people = new Set<number>()
  let written = false
  for (const item of dropped) {
    if (item.itemType === 'ATTENDANCE') {
      for (const student of args.students) {
        if (student.attendance != null && student.attendance !== '') people.add(student.id)
      }
      continue
    }
    if (item.isCommon) {
      const raw = args.commonValues[itemRef(item.source, item.id)] ?? ''
      const note = splitColumnNote(raw)
      if (note.value.trim() !== '' || note.note.trim() !== '') written = true
      continue
    }
    for (const student of args.students) {
      const cell = student.items.find(
        (row) => row.source === item.source && row.item_id === item.id,
      )
      if (!cell) continue
      if (studentCellFilled(item.itemType, cell.value, cell.is_completed)) people.add(student.id)
      if (splitColumnNote(cell.value).note.trim() !== '') written = true
    }
  }

  const title = `${uniqueNames.map((name) => `[${name}]`).join(', ')} 항목이 빠져요`
  const parts: string[] = []
  if (people.size > 0) parts.push(`이 항목에 입력한 내용(${people.size}명)도 함께 사라져요.`)
  else if (written) parts.push('이 항목에 입력한 내용도 함께 사라져요.')
  if (choiceLine) parts.push(choiceLine)
  return { title, detail: parts.length > 0 ? parts.join(' ') : null }
}
