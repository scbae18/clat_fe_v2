'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import Button from '@/components/common/Button'
import ConfirmModal from '@/components/common/ConfirmModal'
import Input from '@/components/common/Input'
import Modal from '@/components/common/Modal'
import Text from '@/components/common/Text'
import Textarea from '@/components/common/Textarea'
import CheckIcon from '@/assets/icons/icon-check.svg'
import SearchIcon from '@/assets/icons/icon-search.svg'
import clatIcon from '@/assets/images/clat-alimtalk-icon.png'
import useToast from '@/hooks/useToast'
import { isAxiosError } from '@/lib/api/http'
import { compareClassName } from '@/lib/compareClassName'
import { hangulIncludes } from '@/lib/hangulSearch'
import { sortStudentsByNameKo } from '@/lib/sortStudents'
import { queryKeys } from '@/lib/queryKeys'
import { useUserStore } from '@/stores/userStore'
import { classService, type Class } from '@/services/class'
import { studentService } from '@/services/student'
import type { Student } from '@/types/student'
import { listParentPhones } from '@/lib/parentPhones'
import {
  alimtalkService,
  kakaoUnavailableToastMessage,
  pollBatchUntilSettled,
  type BroadcastChannel,
  type BroadcastNoticeType,
  type BroadcastSuggestion,
  type AlimtalkDeliveryMode,
} from '@/services/alimtalk'
import CommonSuggestionPopover from '@/app/(main)/lesson/[id]/_components/CommonContent/CommonSuggestionPopover'
import ScheduleDateField from '@/app/(main)/lesson/[id]/_components/AlimtalkSendModal/ScheduleDateField'
import ScheduleTimeField from '@/app/(main)/lesson/[id]/_components/AlimtalkSendModal/ScheduleTimeField'
import { hasSuggestionContent, type CommonSuggestionItem } from '@/types/commonSuggestion'
import { AlimtalkPageHeader } from '../_components/AlimtalkTabs'
import BroadcastSendConfirm, {
  type BroadcastRecipient,
} from './_components/BroadcastSendConfirm/BroadcastSendConfirm'
import {
  BROADCAST_BODY_CHAR_LIMIT,
  BROADCAST_CHAR_LIMIT,
  BROADCAST_NOTICE_HINT,
  BROADCAST_NOTICE_LABEL,
  BROADCAST_NOTICE_MIDDLE,
  BROADCAST_NOTICE_TYPES,
  academyNameForStudent,
  broadcastCharCount,
  renderBroadcastMessage,
} from './_lib/broadcastNotice'
import { useIsPhone } from '@/hooks/useIsPhone'
import MobileBroadcast from './_components/MobileBroadcast/MobileBroadcast'
import * as baseStyles from '../alimtalkSettings.css'
import * as styles from './broadcast.css'

function seoulDatetimeLocal(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const read = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? ''
  const hour = read('hour') === '24' ? '00' : read('hour')
  return `${read('year')}-${read('month')}-${read('day')}T${hour}:${read('minute')}`
}

function formatScheduleLabel(iso: string): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(iso))
  const read = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? ''
  const hour = read('hour') === '24' ? '00' : read('hour')
  return `${Number(read('month'))}월 ${Number(read('day'))}일 ${hour}:${read('minute')}`
}

function toSuggestionItem(row: BroadcastSuggestion): CommonSuggestionItem {
  return {
    template_item_id: 0,
    item_name: BROADCAST_NOTICE_LABEL[row.notice_type],
    mode: row.mode,
    suggested_value: row.suggested_value,
    pattern_template: row.pattern_template,
    pattern_example: row.pattern_example,
    source_label: row.source_label,
    last_class_value: row.last_value,
    last_class_source_label: row.last_source_label,
  }
}

function apiErrorMessage(err: unknown): string | undefined {
  if (!isAxiosError(err)) return undefined
  return (err.response?.data as { error?: { message?: string } } | undefined)?.error?.message
}

function hasPhone(value: string | null | undefined) {
  return Boolean(value && String(value).replace(/\D/g, '').length >= 8)
}

function resolveChannel(
  sendToParent: boolean,
  sendToStudent: boolean,
): BroadcastChannel | null {
  if (sendToParent && sendToStudent) return 'BOTH'
  if (sendToParent) return 'PARENT'
  if (sendToStudent) return 'STUDENT'
  return null
}

function isSelectable(
  student: Student,
  sendToParent: boolean,
  sendToStudent: boolean,
) {
  if (student.locked) return false
  if (!sendToParent && !sendToStudent) return false
  if (sendToStudent && !hasPhone(student.phone)) return false
  if (sendToParent && !listParentPhones(student).some((phone) => hasPhone(phone))) return false
  return true
}

function lacksRequiredPhone(
  student: Student,
  sendToParent: boolean,
  sendToStudent: boolean,
) {
  if (!sendToParent && !sendToStudent) return false
  const needStudent = sendToStudent && !hasPhone(student.phone)
  const needParent = sendToParent && !listParentPhones(student).some((phone) => hasPhone(phone))
  return needStudent || needParent
}

function disableReason(
  student: Student,
  sendToParent: boolean,
  sendToStudent: boolean,
) {
  if (student.locked) return '잠긴 학생'
  if (!sendToParent && !sendToStudent) return '수신 대상 선택'
  const needStudent = sendToStudent && !hasPhone(student.phone)
  const needParent = sendToParent && !listParentPhones(student).some((phone) => hasPhone(phone))
  if (needStudent && needParent) return '번호 없음 · 선택 불가'
  if (needStudent) return '학생 번호 없음 · 선택 불가'
  if (needParent) return '학부모 번호 없음 · 선택 불가'
  return ''
}

export default function AlimtalkBroadcastPage() {
  const queryClient = useQueryClient()
  const { success, error, warning } = useToast()
  const teacherName = useUserStore((s) => s.user?.name) ?? ''
  const isPhone = useIsPhone()
  const [mobileDone, setMobileDone] = useState(0)

  const [deliveryMode, setDeliveryMode] = useState<AlimtalkDeliveryMode>('mock')
  const [classes, setClasses] = useState<Class[]>([])
  const [students, setStudents] = useState<Student[]>([])
  const [classStudentIds, setClassStudentIds] = useState<Record<number, number[]>>({})
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterClassId, setFilterClassId] = useState<number | null>(null)
  const [sendToParent, setSendToParent] = useState(true)
  const [sendToStudent, setSendToStudent] = useState(true)
  const [noticeType, setNoticeType] = useState<BroadcastNoticeType>('MAKEUP')
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())
  const [body, setBody] = useState('')
  const [bodyFocused, setBodyFocused] = useState(false)
  const [suggestion, setSuggestion] = useState<CommonSuggestionItem | null>(null)
  const suggestionAnchorRef = useRef<HTMLDivElement>(null)
  const [pickingTime, setPickingTime] = useState(false)
  const [timeValue, setTimeValue] = useState('')
  const [scheduling, setScheduling] = useState(false)
  const [cancelId, setCancelId] = useState<number | null>(null)
  const [sending, setSending] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [confirmMode, setConfirmMode] = useState<'send' | 'schedule'>('send')
  const [sendProgress, setSendProgress] = useState<{ sent: number; total: number } | null>(null)
  const [lengthOpen, setLengthOpen] = useState(false)
  const [lengthNames, setLengthNames] = useState<string[]>([])

  const channel = resolveChannel(sendToParent, sendToStudent)
  const schedulesQuery = useQuery({
    queryKey: queryKeys.alimtalk.broadcastSchedules,
    queryFn: () => alimtalkService.listBroadcastSchedules(),
  })
  const schedules = schedulesQuery.data ?? []
  const cancelTarget = schedules.find((row) => row.id === cancelId) ?? null

  useEffect(() => {
    let cancelled = false
    void alimtalkService
      .getBroadcastSuggestion(noticeType)
      .then((row) => {
        if (!cancelled) setSuggestion(toSuggestionItem(row))
      })
      .catch(() => {
        if (!cancelled) setSuggestion(null)
      })
    return () => {
      cancelled = true
    }
  }, [noticeType])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const [settings, classRes, studentRes] = await Promise.all([
          alimtalkService.getSettings(),
          classService.getClasses({ status: 'active' }),
          studentService.getStudents(),
        ])
        if (cancelled) return
        setDeliveryMode(settings.delivery_mode)
        setClasses(classRes.data)
        setStudents(studentRes.data)

        // 모바일 홈 '공지 보내기'로 들어오면 그 학생을 미리 고른다.
        const presetId = Number(new URLSearchParams(window.location.search).get('student_id'))
        const preset = presetId ? studentRes.data.find((s) => s.id === presetId) : undefined
        if (preset && !preset.locked) {
          const toParent = isSelectable(preset, true, false)
          const toStudent = isSelectable(preset, false, true)
          if (toParent || toStudent) {
            setSendToParent(toParent)
            setSendToStudent(toStudent)
            setSelectedIds(new Set([preset.id]))
          } else {
            warning(`${preset.name} 학생은 등록된 번호가 없어 선택할 수 없어요.`)
          }
        }

        const map: Record<number, number[]> = {}
        await Promise.all(
          classRes.data.map(async (c) => {
            try {
              const list = await classService.getClassStudents(c.id)
              map[c.id] = list.map((s) => s.id)
            } catch {
              map[c.id] = []
            }
          }),
        )
        if (!cancelled) setClassStudentIds(map)
      } catch {
        if (!cancelled) error('학생·반 목록을 불러오지 못했어요.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount once
  }, [])

  useEffect(() => {
    setSelectedIds((prev) => {
      const next = new Set<number>()
      for (const id of prev) {
        const st = students.find((s) => s.id === id)
        if (st && isSelectable(st, sendToParent, sendToStudent)) next.add(id)
      }
      return next
    })
  }, [sendToParent, sendToStudent, students])

  const filteredStudents = useMemo(() => {
    const q = search.trim().toLowerCase()
    const matched = students.filter((s) => {
      if (filterClassId != null) {
        const inClass =
          (classStudentIds[filterClassId] ?? []).includes(s.id) ||
          s.classes?.some((c) => c.id === filterClassId)
        if (!inClass) return false
      }
      if (!q) return true
      return (
        hangulIncludes(s.name, q) ||
        s.classes?.some((c) => hangulIncludes(c.name, q))
      )
    })
    const reachable: Student[] = []
    const missingPhone: Student[] = []
    for (const student of matched) {
      if (lacksRequiredPhone(student, sendToParent, sendToStudent)) missingPhone.push(student)
      else reachable.push(student)
    }
    return [...sortStudentsByNameKo(reachable), ...sortStudentsByNameKo(missingPhone)]
  }, [students, search, filterClassId, classStudentIds, sendToParent, sendToStudent])

  const selectableFiltered = useMemo(
    () =>
      filteredStudents.filter((s) =>
        isSelectable(s, sendToParent, sendToStudent),
      ),
    [filteredStudents, sendToParent, sendToStudent],
  )

  const allFilteredSelected =
    selectableFiltered.length > 0 &&
    selectableFiltered.every((s) => selectedIds.has(s.id))

  const toggleStudent = useCallback(
    (student: Student) => {
      if (!isSelectable(student, sendToParent, sendToStudent)) return
      setSelectedIds((prev) => {
        const next = new Set(prev)
        if (next.has(student.id)) next.delete(student.id)
        else next.add(student.id)
        return next
      })
    },
    [sendToParent, sendToStudent],
  )

  const selectAllFiltered = useCallback(() => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      for (const s of selectableFiltered) next.add(s.id)
      return next
    })
  }, [selectableFiltered])

  const clearFiltered = useCallback(() => {
    const remove = new Set(filteredStudents.map((s) => s.id))
    setSelectedIds((prev) => {
      const next = new Set<number>()
      for (const id of prev) {
        if (!remove.has(id)) next.add(id)
      }
      return next
    })
  }, [filteredStudents])

  const clearAll = useCallback(() => {
    setSelectedIds(new Set())
  }, [])

  const filterClassName = useMemo(() => {
    if (filterClassId == null) return null
    return classes.find((c) => c.id === filterClassId)?.name ?? null
  }, [classes, filterClassId])

  const noticeBody = body.trim()
  const writtenCount = broadcastCharCount(body)
  const sendBlockReason = !channel || selectedIds.size === 0
    ? '수신자를 선택해 주세요.'
    : !noticeBody
      ? '안내사항을 입력해 주세요.'
      : writtenCount > BROADCAST_BODY_CHAR_LIMIT
        ? `안내사항은 ${BROADCAST_BODY_CHAR_LIMIT.toLocaleString('ko-KR')}자까지 입력할 수 있어요.`
        : ''

  const academyNameFor = useCallback(
    (studentId: number) => academyNameForStudent(studentId, classes, classStudentIds),
    [classes, classStudentIds],
  )

  const charCountFor = useCallback(
    (student: { id: number; name: string }) =>
      broadcastCharCount(
        renderBroadcastMessage(
          academyNameFor(student.id),
          teacherName,
          student.name,
          noticeType,
          noticeBody,
        ),
      ),
    [academyNameFor, teacherName, noticeType, noticeBody],
  )

  const overNames = useMemo(() => {
    return students
      .filter(
        (student) =>
          selectedIds.has(student.id) &&
          isSelectable(student, sendToParent, sendToStudent) &&
          charCountFor(student) > BROADCAST_CHAR_LIMIT,
      )
      .map((student) => student.name)
  }, [students, selectedIds, sendToParent, sendToStudent, charCountFor])

  const previewCount = useMemo(() => {
    const selected = students.filter(
      (student) =>
        selectedIds.has(student.id) && isSelectable(student, sendToParent, sendToStudent),
    )
    if (selected.length === 0) {
      return broadcastCharCount(
        renderBroadcastMessage('', teacherName, '', noticeType, noticeBody),
      )
    }
    return Math.max(...selected.map((student) => charCountFor(student)))
  }, [students, selectedIds, sendToParent, sendToStudent, charCountFor, teacherName, noticeType, noticeBody])

  const confirmRecipients = useMemo(() => {
    const selected = sortStudentsByNameKo(
      students.filter(
        (student) =>
          selectedIds.has(student.id) && isSelectable(student, sendToParent, sendToStudent),
      ),
    )
    const toRow = (
      student: Student,
      phone: string,
      kind: 'student' | 'parent',
      index: number,
    ): BroadcastRecipient => ({
      id: `${kind}-${student.id}-${index}`,
      studentId: student.id,
      name: student.name,
      className: student.classes.map((item) => item.name).filter(Boolean).join(', '),
      phone,
    })
    return {
      students: sendToStudent
        ? selected
            .filter((student) => hasPhone(student.phone))
            .map((student) => toRow(student, student.phone, 'student', 0))
        : [],
      parents: sendToParent
        ? selected.flatMap((student) =>
            listParentPhones(student)
              .filter((phone) => hasPhone(phone))
              .map((phone, index) => toRow(student, phone, 'parent', index)),
          )
        : [],
    }
  }, [students, selectedIds, sendToParent, sendToStudent])

  const previewStudent =
    students.find(
      (student) =>
        selectedIds.has(student.id) && isSelectable(student, sendToParent, sendToStudent),
    ) ?? null
  const previewAcademy = previewStudent ? academyNameFor(previewStudent.id).trim() : ''
  const previewName = previewStudent?.name.trim() ?? ''

  const confirmSchedule = async () => {
    setConfirmOpen(false)
    if (scheduling || !channel || selectedIds.size === 0 || !body.trim() || !timeValue) return
    if (overNames.length > 0) {
      setLengthNames(overNames)
      setLengthOpen(true)
      return
    }
    setScheduling(true)
    try {
      const saved = await alimtalkService.createBroadcastSchedule({
        student_ids: [...selectedIds],
        channel,
        notice_type: noticeType,
        body: body.trim(),
        scheduled_at: `${timeValue}:00+09:00`,
      })
      await queryClient.invalidateQueries({ queryKey: queryKeys.alimtalk.broadcastSchedules })
      setPickingTime(false)
      setTimeValue('')
      success(`${formatScheduleLabel(saved.scheduled_at)}에 예약했어요.`)
      if (isPhone) {
        setSelectedIds(new Set())
        setBody('')
        setMobileDone((n) => n + 1)
      }
    } catch (err) {
      const tooLong = tooLongNames(err)
      if (tooLong) {
        setLengthNames(tooLong)
        setLengthOpen(true)
        return
      }
      error(apiErrorMessage(err) ?? '문자 예약에 실패했어요.')
    } finally {
      setScheduling(false)
    }
  }

  const cancelSchedule = async () => {
    if (cancelId == null) return
    try {
      await alimtalkService.cancelBroadcastSchedule(cancelId)
      await queryClient.invalidateQueries({ queryKey: queryKeys.alimtalk.broadcastSchedules })
      success('예약을 취소했어요.')
      setCancelId(null)
    } catch (err) {
      error(apiErrorMessage(err) ?? '예약 취소에 실패했어요.')
    }
  }

  const requestSend = () => {
    if (!channel || selectedIds.size === 0) {
      error('수신자를 선택해 주세요.')
      return
    }
    if (!body.trim()) {
      error('안내사항을 입력해 주세요.')
      return
    }
    if (overNames.length > 0) {
      setLengthNames(overNames)
      setLengthOpen(true)
      return
    }
    setConfirmMode('send')
    setConfirmOpen(true)
  }

  const requestSchedule = () => {
    if (scheduling || sending) return
    if (!channel || selectedIds.size === 0) {
      error('수신자를 선택해 주세요.')
      return
    }
    if (!body.trim()) {
      error('안내사항을 입력해 주세요.')
      return
    }
    if (!timeValue || timeValue < seoulDatetimeLocal(new Date())) return
    if (overNames.length > 0) {
      setLengthNames(overNames)
      setLengthOpen(true)
      return
    }
    setConfirmMode('schedule')
    setConfirmOpen(true)
  }

  const handleSend = async () => {
    setConfirmOpen(false)
    if (sending) return
    if (!channel || selectedIds.size === 0 || !body.trim()) return
    if (overNames.length > 0) {
      setLengthNames(overNames)
      setLengthOpen(true)
      return
    }

    setSending(true)
    setSendProgress(null)
    try {
      const queued = await alimtalkService.sendBroadcast({
        student_ids: [...selectedIds],
        channel,
        notice_type: noticeType,
        body: body.trim(),
      })
      const res =
        queued.status === 'done'
          ? { success_count: 0, fail_count: 0 }
          : await pollBatchUntilSettled(queued.batch_id, (sent, total) => {
              setSendProgress({ sent, total })
            })
      if (res.fail_count > 0) {
        error(`발송 완료 · 실패 ${res.fail_count}건 (성공 ${res.success_count}건)`)
      } else {
        success(`발송 완료 · ${res.success_count}건`)
      }
      setSelectedIds(new Set())
      setBody('')
      setMobileDone((n) => n + 1)
      const kakaoNotice = kakaoUnavailableToastMessage(res)
      if (kakaoNotice) warning(kakaoNotice, 8000)
    } catch (err) {
      const tooLong = tooLongNames(err)
      if (tooLong) {
        setLengthNames(tooLong)
        setLengthOpen(true)
        return
      }
      const apiMessage = isAxiosError(err)
        ? (err.response?.data as { error?: { message?: string } } | undefined)?.error?.message
        : undefined
      error(apiMessage ?? '발송에 실패했어요. 보낸 문자에서 결과를 확인해 주세요.')
    } finally {
      setSending(false)
      setSendProgress(null)
    }
  }

  if (loading) return null

  if (isPhone) {
    return (
      <MobileBroadcast
        mock={deliveryMode === 'mock'}
        doneCount={mobileDone}
        toParent={sendToParent}
        toStudent={sendToStudent}
        onToggleParent={() => setSendToParent((v) => !v)}
        onToggleStudent={() => setSendToStudent((v) => !v)}
        search={search}
        onSearch={setSearch}
        classes={classes}
        totalStudents={students.length}
        classId={filterClassId}
        className={filterClassName}
        onClass={setFilterClassId}
        rows={filteredStudents.map((s) => {
          const ok = isSelectable(s, sendToParent, sendToStudent)
          return {
            id: s.id,
            name: s.name,
            classLabel: s.classes?.map((c) => c.name).join(', ') ?? '',
            checked: selectedIds.has(s.id),
            disabled: !ok,
            reason: ok ? '' : disableReason(s, sendToParent, sendToStudent),
            over: ok && charCountFor(s) > BROADCAST_CHAR_LIMIT,
          }
        })}
        selectableCount={selectableFiltered.length}
        selectedCount={selectedIds.size}
        selectedName={previewName}
        allSelected={allFilteredSelected}
        onToggleAll={allFilteredSelected ? clearFiltered : selectAllFiltered}
        onClearAll={clearAll}
        onToggle={(id) => {
          const student = students.find((s) => s.id === id)
          if (student) toggleStudent(student)
        }}
        noticeType={noticeType}
        onNoticeType={setNoticeType}
        body={body}
        onBody={setBody}
        writtenCount={writtenCount}
        suggestion={suggestion}
        previewCount={previewCount}
        preview={{
          hasStudent: previewStudent != null,
          academy: previewAcademy,
          teacher: teacherName.trim(),
          name: previewName,
        }}
        recipients={confirmRecipients}
        blockReason={sendBlockReason}
        onSend={requestSend}
        sending={sending}
        sendProgress={sendProgress}
        picking={pickingTime}
        timeValue={timeValue}
        onTime={setTimeValue}
        onOpenPicker={() => {
          setTimeValue(seoulDatetimeLocal(new Date()))
          setPickingTime(true)
        }}
        onClosePicker={() => setPickingTime(false)}
        onSchedule={requestSchedule}
        scheduling={scheduling}
        schedules={schedules}
        confirm={
          confirmOpen
            ? {
                scheduledAtLabel:
                  confirmMode === 'schedule' && timeValue
                    ? formatScheduleLabel(`${timeValue}:00+09:00`)
                    : undefined,
                onConfirm: () => {
                  if (confirmMode === 'schedule') void confirmSchedule()
                  else void handleSend()
                },
                onClose: () => setConfirmOpen(false),
              }
            : null
        }
        lengthNames={lengthOpen ? lengthNames : null}
        onCloseLength={() => setLengthOpen(false)}
      />
    )
  }

  return (
    <div className={baseStyles.pageRoot}>
      <AlimtalkPageHeader />

      {deliveryMode === 'mock' && (
        <div className={baseStyles.deliveryBanner}>
          현재 <strong>모의 전송(mock)</strong> 모드입니다. 실제 카카오 알림톡은 발송되지
          않아요.
        </div>
      )}

      <div className={styles.layout}>
        <div className={styles.leftColumn}>
        <section
          className={styles.panel}
          aria-label="수신자 선택"
          data-tour="alimtalk-broadcast-recipients"
        >
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>수신자 선택</h2>
            <span className={styles.countBadge}>{selectedIds.size}명 선택</span>
          </div>

          <div className={styles.channelBlock}>
            <Text as="p" variant="bodyMd" color="gray700" className={styles.fieldLabel}>
              누구에게 보낼까요?
            </Text>
            <div className={styles.channelRow} role="group" aria-label="수신 대상">
              <button
                type="button"
                className={`${styles.channelCheck}${sendToParent ? ` ${styles.channelCheckActive}` : ''}`}
                aria-pressed={sendToParent}
                onClick={() => setSendToParent((v) => !v)}
              >
                학부모에게 보내기
              </button>
              <button
                type="button"
                className={`${styles.channelCheck}${sendToStudent ? ` ${styles.channelCheckActive}` : ''}`}
                aria-pressed={sendToStudent}
                onClick={() => setSendToStudent((v) => !v)}
              >
                학생에게 보내기
              </button>
            </div>
            <p className={styles.channelHint}>둘 다 선택하면 학부모와 학생 모두에게 보내져요.</p>
          </div>

          <Input
            className={styles.searchInput}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="학생 이름 · 반 이름 검색"
            aria-label="학생 검색"
            trailing={<SearchIcon width={16} height={16} />}
          />

          <div className={styles.filterRow}>
              <button
                type="button"
                className={`${styles.filterChip} ${filterClassId == null ? styles.filterChipActive : styles.filterChipInactive}`}
                onClick={() => setFilterClassId(null)}
              >
                전체
              </button>
              {[...classes]
                .sort((a, b) => compareClassName(a.name, b.name))
                .map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`${styles.filterChip} ${filterClassId === c.id ? styles.filterChipActive : styles.filterChipInactive}`}
                  onClick={() =>
                    setFilterClassId((prev) => (prev === c.id ? null : c.id))
                  }
                >
                  {c.name}
                  <span className={styles.filterChipCount}>{c.student_count}</span>
                </button>
              ))}
            </div>

          <div className={styles.toolbar}>
            <div className={styles.toolbarActions}>
              <button
                type="button"
                className={styles.textAction}
                onClick={allFilteredSelected ? clearFiltered : selectAllFiltered}
                disabled={selectableFiltered.length === 0}
              >
                {allFilteredSelected
                  ? '이 목록 선택 해제'
                  : filterClassName
                    ? `${filterClassName} 전체 선택`
                    : '표시된 학생 전체 선택'}
              </button>
              <button type="button" className={styles.textActionMuted} onClick={clearAll}>
                선택 모두 해제
              </button>
            </div>
            <Text as="span" variant="labelSm" color="gray500" className={styles.captionType}>
              표시 {filteredStudents.length}명 · 선택 가능 {selectableFiltered.length}명
            </Text>
          </div>

          <div className={styles.studentList}>
            {filteredStudents.length === 0 ? (
              <div className={styles.emptyList}>
                <Text as="p" variant="bodyMd" color="gray500" className={styles.bodyType}>
                  조건에 맞는 학생이 없어요.
                </Text>
              </div>
            ) : (
              filteredStudents.map((s) => {
                const ok = isSelectable(s, sendToParent, sendToStudent)
                const missingPhone = lacksRequiredPhone(s, sendToParent, sendToStudent)
                const checked = selectedIds.has(s.id)
                const over = ok && charCountFor(s) > BROADCAST_CHAR_LIMIT
                const classLabel = s.classes?.map((c) => c.name).join(' · ') ?? ''
                return (
                  <button
                    key={s.id}
                    type="button"
                    className={`${styles.studentRow}${checked ? ` ${styles.studentRowSelected}` : ''}${ok ? '' : ` ${styles.studentRowDisabled}`}`}
                    aria-pressed={checked}
                    disabled={!ok}
                    onClick={() => toggleStudent(s)}
                  >
                    {checked ? (
                      <span className={styles.checkBoxOn} aria-hidden>
                        <CheckIcon width={16} height={16} />
                      </span>
                    ) : (
                      <span className={styles.checkBox} aria-hidden />
                    )}
                    <span className={`${styles.studentName}${ok ? '' : ` ${styles.studentNameMuted}`}`}>
                      {s.name}
                    </span>
                    <span className={styles.studentMetaGroup}>
                      {!ok ? (
                        <span className={missingPhone ? styles.studentMetaMissing : styles.studentMetaOver}>
                          {disableReason(s, sendToParent, sendToStudent)}
                        </span>
                      ) : null}
                      {over ? (
                        <span className={styles.studentMetaOver}>1,000자 초과</span>
                      ) : classLabel ? (
                        <span className={styles.studentMeta}>{classLabel}</span>
                      ) : ok ? (
                        <span className={styles.studentMeta}>—</span>
                      ) : null}
                    </span>
                  </button>
                )
              })
            )}
          </div>
        </section>

        <section
          className={styles.panel}
          aria-label="공지 작성"
          data-tour="alimtalk-broadcast-compose"
        >
            <h2 className={styles.sectionTitle}>공지 작성</h2>

            <div className={styles.sectionBlock}>
              <Text as="h3" variant="titleSm" color="gray700" className={styles.fieldLabel}>
                공지 종류
              </Text>
              <div className={styles.typeGrid} role="radiogroup" aria-label="공지 종류">
                {BROADCAST_NOTICE_TYPES.map((type) => {
                  const active = noticeType === type
                  return (
                    <button
                      key={type}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`${styles.typeCard}${active ? ` ${styles.typeCardActive}` : ''}`}
                      onClick={() => setNoticeType(type)}
                    >
                      <span
                        className={`${styles.typeCardTitle}${active ? ` ${styles.typeCardTitleActive}` : ''}`}
                      >
                        {BROADCAST_NOTICE_LABEL[type]}
                      </span>
                      <span className={styles.typeCardHint}>{BROADCAST_NOTICE_HINT[type]}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className={styles.bodyField}>
              <Text as="label" variant="titleSm" color="gray700" className={styles.fieldLabel}>
                안내사항
              </Text>
              <div className={styles.suggestionWrap} ref={suggestionAnchorRef}>
                <div className={styles.bodyBox}>
                  <Textarea
                    className={styles.bodyTextarea}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    onFocus={() => setBodyFocused(true)}
                    onBlur={() => setBodyFocused(false)}
                    placeholder="예: 내일 13시, 3층 강의실에서 보강합니다."
                    aria-label="안내사항"
                  />
                  <p
                    className={
                      writtenCount > BROADCAST_BODY_CHAR_LIMIT
                        ? styles.bodyCountOver
                        : styles.bodyCount
                    }
                  >
                    {`${writtenCount.toLocaleString('ko-KR')} / ${BROADCAST_BODY_CHAR_LIMIT.toLocaleString('ko-KR')}자`}
                  </p>
                </div>
                {bodyFocused && !body.trim() && suggestion && hasSuggestionContent(suggestion) ? (
                  <CommonSuggestionPopover
                    suggestion={suggestion}
                    anchorRef={suggestionAnchorRef}
                    onApplyLastClass={(value) => setBody(value)}
                    onApplySuggestion={(value) => setBody(value)}
                  />
                ) : null}
              </div>
            </div>
        </section>
        </div>

        <aside className={styles.previewSticky} data-tour="alimtalk-broadcast-preview">
          <div className={baseStyles.settingsPreview}>
            <div className={baseStyles.previewHeading}>
              <div className={styles.previewTitleRow}>
                <h2 className={`${baseStyles.previewHeadingTitle} ${styles.previewTitleType}`}>알림톡 미리보기</h2>
                <p
                  className={
                    previewCount > BROADCAST_CHAR_LIMIT ? styles.previewCountOver : styles.previewCount
                  }
                >
                  {`전체 ${previewCount.toLocaleString('ko-KR')} / 1,000자`}
                </p>
              </div>
              <p className={`${baseStyles.previewHeadingText} ${styles.previewSubtitleType}`}>
                실제로 받는 예시 모습이에요. 파란 글씨는 채워진 정보예요.
              </p>
            </div>
            <div className={baseStyles.previewChat}>
              <Image src={clatIcon} alt="" width={36} height={36} className={baseStyles.previewAvatar} />
              <div className={baseStyles.previewThread}>
                <p className={`${baseStyles.previewName} ${styles.previewSenderType}`}>클랫 수업 알림</p>
                <div className={baseStyles.previewBubbleRow}>
                  <div className={baseStyles.previewMessage}>
                    <div className={`${baseStyles.previewArrive} ${styles.previewArriveType}`}>알림톡 공지 도착</div>
                    <div className={baseStyles.previewBody}>
                      <p className={`${baseStyles.previewPhrase} ${styles.previewMessageType}`}>
                        {'안녕하세요. '}
                        {previewStudent && !previewAcademy ? null : (
                          <>
                            <span className={`${baseStyles.previewFilled} ${styles.previewFilledType}`}>
                              {previewAcademy || '{학원명}'}
                            </span>
                            {' '}
                          </>
                        )}
                        <span className={`${baseStyles.previewFilled} ${styles.previewFilledType}`}>
                          {teacherName.trim() || '{강사명}'}
                        </span>
                        {'입니다.\n'}
                        <span className={`${baseStyles.previewFilled} ${styles.previewFilledType}`}>
                          {previewName || '{학생이름}'}
                        </span>
                        {` 학생의 ${BROADCAST_NOTICE_MIDDLE[noticeType]}입니다.\n\n`}
                        <span className={`${baseStyles.previewFilled} ${styles.previewFilledType}`}>
                          {noticeBody || '{안내사항}'}
                        </span>
                      </p>
                    </div>
                  </div>
                  <p className={`${baseStyles.previewClock} ${styles.previewClockType}`}>오후 09:54</p>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.previewFooter}>
            <div className={styles.summaryActions}>
              <Button
                variant="outlined"
                size="form"
                onClick={() => {
                  if (pickingTime) {
                    setPickingTime(false)
                    return
                  }
                  setTimeValue(seoulDatetimeLocal(new Date()))
                  setPickingTime(true)
                }}
                disabled={sending || scheduling || (Boolean(sendBlockReason) && !pickingTime)}
              >
                {pickingTime ? '예약 닫기' : '예약'}
              </Button>
              <Button
                variant="primary"
                size="form"
                onClick={requestSend}
                disabled={sending || scheduling || Boolean(sendBlockReason)}
                aria-describedby={sendBlockReason ? 'broadcast-send-reason' : undefined}
              >
                {sending ? '보내는 중…' : '보내기'}
              </Button>
            </div>
            {sendBlockReason ? (
              <p id="broadcast-send-reason" className={styles.sendBlockReason}>
                {sendBlockReason}
              </p>
            ) : null}
            {pickingTime ? (
              <div className={styles.schedulePick}>
                <Text as="span" variant="bodyMd" color="gray500" className={styles.bodyType}>
                  한국 시간
                </Text>
                <ScheduleDateField
                  value={timeValue.slice(0, 10)}
                  minDate={seoulDatetimeLocal(new Date()).slice(0, 10)}
                  onChange={(date) => {
                    const now = seoulDatetimeLocal(new Date())
                    const time = timeValue.slice(11, 16)
                    const nextTime =
                      date === now.slice(0, 10) && time < now.slice(11, 16) ? now.slice(11, 16) : time
                    setTimeValue(`${date}T${nextTime}`)
                  }}
                />
                <ScheduleTimeField
                  value={timeValue.slice(11, 16)}
                  nowTime={seoulDatetimeLocal(new Date()).slice(11, 16)}
                  minTime={
                    timeValue.slice(0, 10) === seoulDatetimeLocal(new Date()).slice(0, 10)
                      ? seoulDatetimeLocal(new Date()).slice(11, 16)
                      : undefined
                  }
                  onChange={(time) => {
                    const now = seoulDatetimeLocal(new Date())
                    const next = `${timeValue.slice(0, 10)}T${time}`
                    if (next < now) return
                    setTimeValue(next)
                  }}
                />
                <Button
                  variant="outlined"
                  size="md"
                  onClick={requestSchedule}
                  disabled={
                    scheduling ||
                    sending ||
                    !timeValue ||
                    timeValue < seoulDatetimeLocal(new Date()) ||
                    selectedIds.size === 0 ||
                    !channel ||
                    !body.trim()
                  }
                >
                  {scheduling ? '예약하는 중…' : '이 시각에 예약'}
                </Button>
              </div>
            ) : null}
            {schedules.length > 0 ? (
              <ul className={styles.scheduleList}>
                {schedules.map((row) => (
                  <li key={row.id} className={styles.scheduleItem}>
                    <span>
                      {formatScheduleLabel(row.scheduled_at)} · {BROADCAST_NOTICE_LABEL[row.notice_type]} ·{' '}
                      {row.student_count}명
                    </span>
                    <Button variant="ghost" size="sm" onClick={() => setCancelId(row.id)}>
                      예약 취소
                    </Button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </aside>
      </div>
      <Modal isOpen={lengthOpen} onClose={() => setLengthOpen(false)} size="sm">
        <div className={styles.lengthBody}>
          <Text variant="headingMd" as="h2" className={styles.lengthTitle}>
            1000자를 넘어가는 문자가 있어요
          </Text>
          {lengthNames.map((name, index) => (
            <Text key={`${name}-${index}`} variant="bodyLg" color="gray500">
              {name}
            </Text>
          ))}
        </div>
        <Button variant="primary" size="md" fullWidth onClick={() => setLengthOpen(false)}>
          확인
        </Button>
      </Modal>
      <BroadcastSendConfirm
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          if (confirmMode === 'schedule') void confirmSchedule()
          else void handleSend()
        }}
        noticeLabel={BROADCAST_NOTICE_LABEL[noticeType]}
        scheduledAtLabel={
          confirmMode === 'schedule' && timeValue
            ? formatScheduleLabel(`${timeValue}:00+09:00`)
            : undefined
        }
        students={confirmRecipients.students}
        parents={confirmRecipients.parents}
      />
      {sending && typeof document !== 'undefined'
        ? createPortal(
            <div className={styles.sendingOverlay} role="status" aria-live="polite">
              <div className={styles.sendingModal}>
                <Text variant="titleMd">
                  {sendProgress
                    ? `보내는 중 ${sendProgress.sent}/${sendProgress.total}`
                    : '보내는 중…'}
                </Text>
                <div className={styles.loadingDots} aria-hidden>
                  <span className={styles.loadingDot} />
                  <span className={`${styles.loadingDot} ${styles.loadingDotDelay1}`} />
                  <span className={`${styles.loadingDot} ${styles.loadingDotDelay2}`} />
                </div>
                <Text variant="bodyMd" color="gray500">
                  알림톡을 발송하고 있어요. 잠시만 기다려 주세요.
                </Text>
              </div>
            </div>,
            document.body,
          )
        : null}
      <ConfirmModal
        isOpen={cancelTarget != null}
        onClose={() => setCancelId(null)}
        onConfirm={() => void cancelSchedule()}
        title="예약을 취소할까요?"
        descriptions={
          cancelTarget
            ? [
                `${BROADCAST_NOTICE_LABEL[cancelTarget.notice_type]} · ${formatScheduleLabel(cancelTarget.scheduled_at)}`,
                '예약 알림톡이 발송되지 않습니다.',
              ]
            : []
        }
        confirmLabel="예약 취소"
      />
    </div>
  )
}

function tooLongNames(error: unknown): string[] | null {
  if (!isAxiosError(error)) return null
  const body = (
    error.response?.data as {
      error?: { code?: string; students?: Array<{ student_name?: string }> }
    }
  )?.error
  if (body?.code !== 'MESSAGE_TOO_LONG') return null
  const students = Array.isArray(body.students) ? body.students : []
  return students.map((student) => student.student_name || '학생')
}
