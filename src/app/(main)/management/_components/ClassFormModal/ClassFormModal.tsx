'use client'

import { useEffect, useMemo, useRef, useState, type CompositionEvent, type KeyboardEvent } from 'react'
import Text from '@/components/common/Text'
import Input from '@/components/common/Input'
import useToggleArray from '@/hooks/useToggleArray'
import Modal from '@/components/common/Modal'
import Dropdown from '@/components/common/Dropdown'
import { compareClassName } from '@/lib/compareClassName'
import { hangulIncludes } from '@/lib/hangulSearch'
import { classService } from '@/services/class'
import { studentService } from '@/services/student'
import { templateService, type Template } from '@/services/template'
import type { Student } from '@/types/student'
import { useIsPhone } from '@/hooks/useIsPhone'
import { MobileActions, MobileButton, MobileSheet } from '@/components/mobile/MobileUi'
import { MobileCheckRow, MobileSearch } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import { DayPicker, FormChip, FormGroup, FormInput, FormSelect } from '@/components/student/MobileStudentForm/MobileStudentForm'
import * as form from '@/components/student/MobileStudentForm/MobileStudentForm.css'
import CheckboxOnIcon from './checkbox-on.svg'
import ChevronIcon from './chevron.svg'
import {
  titleStyle,
  formStyle,
  nameRowStyle,
  fieldStyle,
  nameFieldStyle,
  labelStyle,
  requiredMarkStyle,
  fieldInputStyle,
  academyInputWrapStyle,
  academyGhostStyle,
  academyGhostTypedStyle,
  academyGhostHintStyle,
  dayGroupStyle,
  dayButtonRecipe,
  templateWrapStyle,
  templateTriggerStyle,
  templatePlaceholderStyle,
  templateChevronStyle,
  searchInputStyle,
  studentsStyle,
  studentButtonRecipe,
  checkOffStyle,
  checkOnStyle,
  studentNameStyle,
  studentMetaStyle,
  studentSchoolStyle,
  studentClassStyle,
  actionsStyle,
  cancelButtonStyle,
  confirmButtonRecipe,
} from './ClassFormModal.css'

const DAYS = [
  { label: '월', value: 1 },
  { label: '화', value: 2 },
  { label: '수', value: 3 },
  { label: '목', value: 4 },
  { label: '금', value: 5 },
  { label: '토', value: 6 },
  { label: '일', value: 0 },
]

export interface ClassFormData {
  academyName: string
  name: string
  dayOfWeek: number[]
  defaultTemplateId: number | null
  studentIds: number[]
}

function schoolLine(student: Student): string {
  const school = student.school_name?.trim() ?? ''
  const grade = student.grade?.trim() ?? ''
  if (school && grade) return `${school} · ${grade}`
  return school || grade
}

function classLine(student: Student): string {
  return student.classes.map((cls) => cls.name).filter(Boolean).join(', ')
}

function leadingAcademyName(query: string, savedAcademies: readonly string[]): string | null {
  if (!query.trim()) return null
  for (const saved of savedAcademies) {
    if (saved.length > query.length && saved.startsWith(query)) return saved
  }
  return null
}

interface ClassFormModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (data: ClassFormData) => void
  mode: 'add' | 'edit'
  defaultValues?: ClassFormData
}

export default function ClassFormModal({
  isOpen,
  onClose,
  onConfirm,
  mode,
  defaultValues,
}: ClassFormModalProps) {
  const isPhone = useIsPhone()
  const [academyName, setAcademyName] = useState('')
  const [savedAcademies, setSavedAcademies] = useState<string[]>([])
  const [academyFocused, setAcademyFocused] = useState(false)
  const [academyDismissed, setAcademyDismissed] = useState<string | null>(null)
  const savedAcademiesRef = useRef(savedAcademies)
  const acceptAfterComposition = useRef<string | null>(null)
  savedAcademiesRef.current = savedAcademies
  const [name, setName] = useState('')
  const [templateId, setTemplateId] = useState<number | null>(null)
  const [templates, setTemplates] = useState<Template[]>([])
  const [students, setStudents] = useState<Student[]>([])
  const [studentsReady, setStudentsReady] = useState(false)
  const [studentQuery, setStudentQuery] = useState('')
  const [studentIds, setStudentIds] = useState<number[]>([])
  const { items: selectedDays, toggle: toggleDay, set: setSelectedDays, reset: resetDays } = useToggleArray<number>()

  useEffect(() => {
    if (!isOpen) return
    if (defaultValues) {
      setAcademyName(defaultValues.academyName)
      setName(defaultValues.name)
      setSelectedDays(defaultValues.dayOfWeek)
      setTemplateId(defaultValues.defaultTemplateId)
    }
    if (mode !== 'add') return
    let cancelled = false
    templateService
      .getTemplates()
      .then((list) => {
        if (!cancelled) setTemplates(list)
      })
      .catch(() => {
        if (!cancelled) setTemplates([])
      })
    setStudentsReady(false)
    studentService
      .getStudents()
      .then((result) => {
        if (!cancelled) setStudents(result.data)
      })
      .catch(() => {
        if (!cancelled) setStudents([])
      })
      .finally(() => {
        if (!cancelled) setStudentsReady(true)
      })
    return () => {
      cancelled = true
    }
  }, [isOpen, defaultValues, mode, setSelectedDays])

  useEffect(() => {
    if (!isOpen) return
    let cancelled = false
    classService
      .getClasses()
      .then((res) => {
        if (cancelled) return
        const counts = new Map<string, number>()
        for (const cls of res.data) {
          const saved = cls.academy_name.trim()
          if (!saved) continue
          counts.set(saved, (counts.get(saved) ?? 0) + 1)
        }
        const ranked = [...counts.entries()].sort((left, right) => {
          if (right[1] !== left[1]) return right[1] - left[1]
          return compareClassName(left[0], right[0])
        })
        setSavedAcademies(ranked.map(([name]) => name))
      })
      .catch(() => {
        if (!cancelled) setSavedAcademies([])
      })
    return () => {
      cancelled = true
    }
  }, [isOpen])

  const academyMatch = useMemo(
    () => leadingAcademyName(academyName, savedAcademies),
    [academyName, savedAcademies],
  )
  const academyHint =
    academyFocused && academyMatch && academyDismissed !== academyName
      ? academyMatch.slice(academyName.length)
      : ''

  const handleAcademyKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const composing = event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229
    if (event.key === 'Escape') {
      if (!composing && academyHint) setAcademyDismissed(academyName)
      return
    }
    const acceptKey = event.key === 'Enter' || (event.key === 'Tab' && !event.shiftKey)
    if (!acceptKey || !academyHint || !academyMatch) return
    event.preventDefault()
    if (composing) {
      const match = academyMatch
      acceptAfterComposition.current = match
      window.setTimeout(() => {
        if (acceptAfterComposition.current !== match) return
        acceptAfterComposition.current = null
        setAcademyName(match)
      }, 0)
      return
    }
    setAcademyName(academyMatch)
  }

  const handleAcademyCompositionEnd = (event: CompositionEvent<HTMLInputElement>) => {
    const pending = acceptAfterComposition.current
    if (!pending) return
    acceptAfterComposition.current = null
    const match = leadingAcademyName(event.currentTarget.value, savedAcademiesRef.current) ?? pending
    setAcademyName(match)
  }

  const handleClose = () => {
    setAcademyName('')
    setAcademyFocused(false)
    setAcademyDismissed(null)
    acceptAfterComposition.current = null
    setName('')
    setTemplateId(null)
    setStudentQuery('')
    setStudentIds([])
    resetDays()
    onClose()
  }

  const toggleStudent = (id: number) => {
    setStudentIds((current) =>
      current.includes(id) ? current.filter((studentId) => studentId !== id) : [...current, id],
    )
  }

  const visibleStudents = useMemo(() => {
    const query = studentQuery.trim()
    return students
      .filter(
        (student) =>
          query === '' ||
          hangulIncludes(student.name, query) ||
          student.phone.includes(query) ||
          hangulIncludes(student.school_name ?? '', query),
      )
      .sort((a, b) => a.name.localeCompare(b.name, 'ko'))
  }, [studentQuery, students])

  const canSubmit = Boolean(academyName.trim() && name.trim() && selectedDays.length > 0)

  const handleConfirm = () => {
    if (!canSubmit) return
    onConfirm({
      academyName,
      name,
      dayOfWeek: selectedDays,
      defaultTemplateId: mode === 'add' ? templateId : null,
      studentIds: mode === 'add' ? studentIds : [],
    })
    handleClose()
  }

  if (isPhone) {
    const title = mode === 'add' ? '반 추가' : '반 정보 수정'
    const typed = academyName.trim()
    const suggestions = savedAcademies
      .filter((saved) => saved !== typed && (typed === '' || hangulIncludes(saved, typed)))
      .slice(0, 6)
    return (
      <MobileSheet
        open={isOpen}
        onClose={handleClose}
        label={title}
        title={title}
        footer={
          <MobileActions>
            <MobileButton tone="gray" onClick={handleClose}>
              취소
            </MobileButton>
            <MobileButton disabled={!canSubmit} onClick={handleConfirm}>
              {mode === 'add' ? '추가' : '저장'}
            </MobileButton>
          </MobileActions>
        }
      >
        <FormInput label="학원명" required value={academyName} placeholder="예) OO학원" autoComplete="off" onValue={setAcademyName}>
          {suggestions.length > 0 ? (
            <div className={form.chips}>
              {suggestions.map((saved) => (
                <FormChip key={saved} on={false} onClick={() => setAcademyName(saved)}>
                  {saved}
                </FormChip>
              ))}
            </div>
          ) : null}
        </FormInput>
        <FormInput label="반 이름" required value={name} placeholder="예) 미적분 A반" onValue={setName} />
        <FormGroup label="수업 요일" required>
          <DayPicker value={selectedDays} onToggle={toggleDay} />
        </FormGroup>
        {mode === 'add' ? (
          <>
            <FormSelect
              label="기본 수업 템플릿"
              value={templateId == null ? '' : String(templateId)}
              onChange={(value) => setTemplateId(value ? Number(value) : null)}
              options={[
                { label: '선택 안 함', value: '' },
                ...templates.map((template) => ({ label: template.name, value: String(template.id) })),
              ]}
            />
            <FormGroup label={studentIds.length > 0 ? `학생 ${studentIds.length}명 선택` : '학생'}>
              <MobileSearch value={studentQuery} onChange={setStudentQuery} placeholder="학생 이름 또는 전화번호 검색" />
              <div className={form.pickList} data-scroll="true">
                {!studentsReady ? (
                  <p className={kit.empty}>불러오는 중</p>
                ) : students.length === 0 ? (
                  <p className={kit.empty}>등록된 학생이 없어요.</p>
                ) : visibleStudents.length === 0 ? (
                  <p className={kit.empty}>검색 결과가 없어요</p>
                ) : (
                  visibleStudents.map((student) => (
                    <MobileCheckRow
                      key={student.id}
                      on={studentIds.includes(student.id)}
                      name={student.name}
                      meta={[schoolLine(student), classLine(student)].filter(Boolean).join(' | ')}
                      onToggle={() => toggleStudent(student.id)}
                    />
                  ))
                )}
              </div>
            </FormGroup>
          </>
        ) : null}
      </MobileSheet>
    )
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      size="panel"
      footer={
        <div className={actionsStyle}>
          <button type="button" className={cancelButtonStyle} onClick={handleClose}>
            취소
          </button>
          <button
            type="button"
            className={confirmButtonRecipe({ enabled: canSubmit })}
            disabled={!canSubmit}
            onClick={handleConfirm}
          >
            {mode === 'add' ? '추가' : '저장'}
          </button>
        </div>
      }
    >
      <div className={formStyle}>
        <Text variant="headingLg" as="h2" className={titleStyle}>
          {mode === 'add' ? '반 추가' : '반 정보 수정'}
        </Text>
        <div className={nameRowStyle}>
          <div className={`${fieldStyle} ${nameFieldStyle}`}>
            <span className={labelStyle}>
              학원명 <span className={requiredMarkStyle}>*</span>
            </span>
            <div className={academyInputWrapStyle}>
              <Input
                variant="default"
                className={fieldInputStyle}
                value={academyName}
                onChange={(e) => {
                  setAcademyName(e.target.value)
                  setAcademyDismissed(null)
                  setAcademyFocused(true)
                }}
                onFocus={() => setAcademyFocused(true)}
                onBlur={() => setAcademyFocused(false)}
                onKeyDown={handleAcademyKeyDown}
                onCompositionEnd={handleAcademyCompositionEnd}
                placeholder="예) OO학원"
                autoComplete="off"
                aria-autocomplete="inline"
              />
              {academyHint ? (
                <div className={academyGhostStyle} aria-hidden="true">
                  <span className={academyGhostTypedStyle}>{academyName}</span>
                  <span className={academyGhostHintStyle}>{academyHint}</span>
                </div>
              ) : null}
            </div>
          </div>
          <div className={`${fieldStyle} ${nameFieldStyle}`}>
            <span className={labelStyle}>
              반 이름 <span className={requiredMarkStyle}>*</span>
            </span>
            <Input
              variant="default"
              className={fieldInputStyle}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="예) 미적분 A반"
            />
          </div>
        </div>
        <div className={fieldStyle}>
          <span className={labelStyle}>
            수업 요일 <span className={requiredMarkStyle}>*</span>
          </span>
          <div className={dayGroupStyle}>
            {DAYS.map((day) => (
              <button
                key={day.value}
                type="button"
                className={dayButtonRecipe({ selected: selectedDays.includes(day.value) })}
                onClick={() => toggleDay(day.value)}
              >
                {day.label}
              </button>
            ))}
          </div>
        </div>
        {mode === 'add' ? (
          <>
          <div className={fieldStyle}>
            <span className={labelStyle}>기본 수업 템플릿</span>
            <div className={templateWrapStyle}>
              <Dropdown
                fullWidth
                ariaLabel="기본 수업 템플릿"
                placeholder="선택 안 함"
                triggerClassName={`${templateTriggerStyle}${templateId == null ? ` ${templatePlaceholderStyle}` : ''}`}
                value={templateId == null ? '' : String(templateId)}
                onChange={(value) => setTemplateId(value ? Number(value) : null)}
                options={[
                  { label: '선택 안 함', value: '' },
                  ...templates.map((template) => ({
                    label: template.name,
                    value: String(template.id),
                  })),
                ]}
              />
              <ChevronIcon width={16} height={16} className={templateChevronStyle} aria-hidden />
            </div>
          </div>
          <div className={fieldStyle}>
            <span className={labelStyle}>학생</span>
            <Input
              className={searchInputStyle}
              value={studentQuery}
              placeholder="학생 이름 또는 전화번호 검색"
              onChange={(event) => setStudentQuery(event.target.value)}
            />
            <div className={studentsStyle}>
              {!studentsReady ? (
                <Text variant="bodyMd" color="gray500">
                  불러오는 중
                </Text>
              ) : students.length === 0 ? (
                <Text variant="bodyMd" color="gray500">
                  등록된 학생이 없어요.
                </Text>
              ) : visibleStudents.length === 0 ? (
                <Text variant="bodyMd" color="gray500">
                  검색 결과가 없어요
                </Text>
              ) : (
                visibleStudents.map((student) => {
                  const selected = studentIds.includes(student.id)
                  const school = schoolLine(student)
                  const classes = classLine(student)
                  return (
                    <button
                      key={student.id}
                      type="button"
                      className={studentButtonRecipe({ selected })}
                      aria-pressed={selected}
                      onClick={() => toggleStudent(student.id)}
                    >
                      {selected ? (
                        <CheckboxOnIcon width={16} height={16} className={checkOnStyle} />
                      ) : (
                        <span className={checkOffStyle} />
                      )}
                      <Text variant="titleSm" className={studentNameStyle}>
                        {student.name}
                      </Text>
                      {school || classes ? (
                        <span className={studentMetaStyle}>
                          <Text variant="bodyMd" color="gray500" className={studentSchoolStyle}>
                            {school}
                          </Text>
                          {classes ? <span className={studentClassStyle}>{classes}</span> : null}
                        </span>
                      ) : null}
                    </button>
                  )
                })
              )}
            </div>
          </div>
          </>
        ) : null}
      </div>
    </Modal>
  )
}
