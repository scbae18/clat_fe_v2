'use client'

import { useEffect, useMemo, useState, type KeyboardEvent } from 'react'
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
  suggestListStyle,
  suggestOptionStyle,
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

interface ClassFormData {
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
  const [academyName, setAcademyName] = useState('')
  const [savedAcademies, setSavedAcademies] = useState<string[]>([])
  const [academyFocused, setAcademyFocused] = useState(false)
  const [academyActive, setAcademyActive] = useState(0)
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
        const names = new Set<string>()
        for (const cls of res.data) {
          const saved = cls.academy_name.trim()
          if (saved) names.add(saved)
        }
        setSavedAcademies([...names].sort(compareClassName))
      })
      .catch(() => {
        if (!cancelled) setSavedAcademies([])
      })
    return () => {
      cancelled = true
    }
  }, [isOpen])

  const academySuggestions = useMemo(() => {
    const query = academyName.trim()
    if (!query) return []
    return savedAcademies.filter((saved) => saved !== query && hangulIncludes(saved, query))
  }, [academyName, savedAcademies])

  const showAcademySuggestions = academyFocused && academySuggestions.length > 0

  const pickAcademy = (value: string) => {
    setAcademyName(value)
    setAcademyFocused(false)
    setAcademyActive(0)
  }

  const handleAcademyKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!showAcademySuggestions) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setAcademyActive((current) => (current + 1) % academySuggestions.length)
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setAcademyActive((current) => (current - 1 + academySuggestions.length) % academySuggestions.length)
      return
    }
    if (event.key === 'Enter') {
      const picked = academySuggestions[academyActive]
      if (!picked) return
      event.preventDefault()
      pickAcademy(picked)
      return
    }
    if (event.key === 'Escape') {
      event.preventDefault()
      setAcademyFocused(false)
    }
  }

  const handleClose = () => {
    setAcademyName('')
    setAcademyFocused(false)
    setAcademyActive(0)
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
            <Input
              variant="default"
              className={fieldInputStyle}
              value={academyName}
              onChange={(e) => {
                setAcademyName(e.target.value)
                setAcademyActive(0)
                setAcademyFocused(true)
              }}
              onFocus={() => setAcademyFocused(true)}
              onBlur={() => setAcademyFocused(false)}
              onKeyDown={handleAcademyKeyDown}
              placeholder="예) OO학원"
              autoComplete="off"
              aria-autocomplete="list"
              aria-expanded={showAcademySuggestions}
              aria-controls="academy-name-suggestions"
              aria-activedescendant={
                showAcademySuggestions ? `academy-name-option-${academyActive}` : undefined
              }
            />
            {showAcademySuggestions ? (
              <ul id="academy-name-suggestions" className={suggestListStyle} role="listbox">
                {academySuggestions.map((saved, index) => (
                  <li key={saved} role="presentation">
                    <button
                      id={`academy-name-option-${index}`}
                      type="button"
                      role="option"
                      aria-selected={index === academyActive}
                      data-active={index === academyActive ? 'true' : 'false'}
                      className={suggestOptionStyle}
                      onMouseEnter={() => setAcademyActive(index)}
                      onMouseDown={(event) => {
                        event.preventDefault()
                        pickAcademy(saved)
                      }}
                    >
                      {saved}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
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
                        <CheckboxOnIcon width={16} height={16} />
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
