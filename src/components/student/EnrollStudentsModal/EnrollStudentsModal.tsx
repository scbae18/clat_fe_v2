'use client'

import Text from '@/components/common/Text'
import Input from '@/components/common/Input'
import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'
import CheckIcon from '@/assets/icons/icon-check.svg'
import { colors } from '@/styles/tokens/colors'
import { useEnrollStudentsModal } from '@/hooks/student/useEnrollStudentsModal'
import type { Student } from '@/types/student'
import {
  titleStyle,
  searchWrapperStyle,
  studentListStyle,
  studentRowStyle,
  studentRowSelectedStyle,
  studentNameStyle,
  studentPhoneStyle,
  actionsStyle,
  classTitleGroupStyle,
  classSubtitleStyle,
  classListStyle,
  classRowStyle,
  classRowSelectedStyle,
  classCheckStyle,
  classCheckOnStyle,
  classNameStyle,
  classSchoolStyle,
  classSpacerStyle,
  classAffiliationStyle,
  classActionsStyle,
  classCancelButtonStyle,
  classConfirmButtonStyle,
  emptyStyle,
} from './EnrollStudentsModal.css'

export interface EnrollStudentsModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (studentIds: number[], students?: Student[]) => void
  currentStudentIds?: number[]
  /** 반 상세에서 기존 학생을 넣을 때. 수업 입력은 이 값을 넘기지 않는다. */
  className?: string
}

function schoolGradeLabel(student: Student) {
  const school = student.school_name?.trim() ?? ''
  const grade = student.grade?.trim() ?? ''
  if (school && grade) return `${school} · ${grade}`
  return school || grade
}

function affiliationLabel(student: Student) {
  const names = (student.classes ?? []).map((item) => item.name).filter(Boolean)
  return names.length > 0 ? names.join(', ') : '소속 반 없음'
}

/** 기존 학생을 반에 추가 (등록 폼과 별개) */
export default function EnrollStudentsModal({
  isOpen,
  onClose,
  onConfirm,
  currentStudentIds = [],
  className,
}: EnrollStudentsModalProps) {
  const forClass = className != null
  const enroll = useEnrollStudentsModal({
    isOpen,
    currentStudentIds,
    onClose,
    onConfirm,
    searchBy: forClass ? 'school' : 'phone',
  })

  if (forClass) {
    return (
      <Modal isOpen={isOpen} onClose={enroll.handleClose} size="panel">
        <div className={classTitleGroupStyle}>
          <Text variant="headingLg">{className}에 학생 추가</Text>
          <Text variant="bodyMd" color="gray500" className={classSubtitleStyle}>
            새 학생은 학생 탭에서 먼저 추가해요.
          </Text>
        </div>
        <div className={searchWrapperStyle}>
          <Input
            value={enroll.search}
            onChange={(e) => enroll.setSearch(e.target.value)}
            placeholder="학생 이름 또는 학교명 입력"
          />
        </div>
        <div className={classListStyle}>
          {enroll.filtered.length === 0 ? (
            <div className={emptyStyle}>검색 결과가 없어요</div>
          ) : (
            enroll.filtered.map((student) => {
              const isSelected = enroll.selectedIds.includes(student.id)
              const schoolGrade = schoolGradeLabel(student)
              return (
                <div
                  key={student.id}
                  className={`${classRowStyle}${isSelected ? ` ${classRowSelectedStyle}` : ''}`}
                  onClick={() => enroll.toggleSelect(student.id)}
                >
                  {isSelected ? (
                    <CheckIcon width={16} height={16} className={classCheckOnStyle} />
                  ) : (
                    <span className={classCheckStyle} />
                  )}
                  <span className={classNameStyle}>{student.name}</span>
                  {schoolGrade ? <span className={classSchoolStyle}>{schoolGrade}</span> : null}
                  <span className={classSpacerStyle} />
                  <span className={classAffiliationStyle}>{affiliationLabel(student)}</span>
                </div>
              )
            })
          )}
        </div>
        <div className={classActionsStyle}>
          <button type="button" className={classCancelButtonStyle} onClick={enroll.handleClose}>
            취소
          </button>
          <button
            type="button"
            className={classConfirmButtonStyle}
            disabled={!enroll.canSubmit}
            onClick={enroll.handleConfirm}
          >
            {enroll.selectedIds.length}명 추가
          </button>
        </div>
      </Modal>
    )
  }

  return (
    <Modal isOpen={isOpen} onClose={enroll.handleClose} size="md">
      <div className={titleStyle}>
        <Text variant="headingLg">학생 추가</Text>
      </div>
      <div className={searchWrapperStyle}>
        <Input
          value={enroll.search}
          onChange={(e) => enroll.setSearch(e.target.value)}
          placeholder="학생 이름 또는 전화번호 검색"
        />
      </div>
      <div className={studentListStyle}>
        {enroll.filtered.length === 0 ? (
          <div className={emptyStyle}>검색 결과가 없어요</div>
        ) : (
          enroll.filtered.map((student) => {
            const isSelected = enroll.selectedIds.includes(student.id)
            return (
              <div
                key={student.id}
                className={`${studentRowStyle}${isSelected ? ` ${studentRowSelectedStyle}` : ''}`}
                onClick={() => enroll.toggleSelect(student.id)}
              >
                <CheckIcon
                  width={16}
                  height={16}
                  style={{ color: isSelected ? colors.primary500 : colors.gray200 }}
                />
                <span className={studentNameStyle}>{student.name}</span>
                <span className={studentPhoneStyle}>{student.phone}</span>
              </div>
            )
          })
        )}
      </div>
      <div className={actionsStyle}>
        <Button variant="ghost" size="form" fullWidth onClick={enroll.handleClose}>
          취소
        </Button>
        <Button
          variant="primary"
          size="form"
          fullWidth
          disabled={!enroll.canSubmit}
          onClick={enroll.handleConfirm}
        >
          추가 {enroll.selectedIds.length > 0 && `(${enroll.selectedIds.length})`}
        </Button>
      </div>
    </Modal>
  )
}
