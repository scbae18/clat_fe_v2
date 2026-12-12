'use client'

import Text from '@/components/common/Text'
import Input from '@/components/common/Input'
import Modal from '@/components/common/Modal'
import CheckIcon from '@/assets/icons/icon-check.svg'
import { useEnrollStudentsModal } from '@/hooks/student/useEnrollStudentsModal'
import type { Student } from '@/types/student'
import {
  searchWrapperStyle,
  classTitleGroupStyle,
  classSubtitleStyle,
  classListStyle,
  classRowStyle,
  classRowSelectedStyle,
  classRowDisabledStyle,
  classCheckStyle,
  classCheckOnStyle,
  classNameStyle,
  classSchoolStyle,
  classSpacerStyle,
  classAffiliationStyle,
  classAffiliationNameStyle,
  classAffiliationExtraStyle,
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
  /** 수업 입력에서 이미 수업에 있는 학생을 선택 불가로 보여 준다. */
  disableExisting?: boolean
  /** 반 상세에서 기존 학생을 넣을 때. 수업 입력은 이 값을 넘기지 않는다. */
  className?: string
  description?: string
}

function schoolGradeLabel(student: Student) {
  const school = student.school_name?.trim() ?? ''
  const grade = student.grade?.trim() ?? ''
  if (school && grade) return `${school} · ${grade}`
  return school || grade
}

function AffiliationLabel({ student }: { student: Student }) {
  const names = (student.classes ?? []).map((item) => item.name).filter(Boolean)
  const extra = names.length >= 2 ? names.length - 1 : 0

  return (
    <span className={classAffiliationStyle}>
      <span className={classAffiliationNameStyle}>{names[0] ?? '소속 반 없음'}</span>
      {extra > 0 ? <span className={classAffiliationExtraStyle}>{`외 ${extra}개`}</span> : null}
    </span>
  )
}

/** 기존 학생을 반·수업에 추가 (등록 폼과 별개) */
export default function EnrollStudentsModal({
  isOpen,
  onClose,
  onConfirm,
  currentStudentIds = [],
  disableExisting = false,
  className,
  description = '새 학생은 학생 탭에서 먼저 추가해요.',
}: EnrollStudentsModalProps) {
  const enroll = useEnrollStudentsModal({
    isOpen,
    currentStudentIds,
    disableExisting,
    onClose,
    onConfirm,
  })

  return (
    <Modal
      isOpen={isOpen}
      onClose={enroll.handleClose}
      size="panel"
      footer={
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
      }
    >
      <div className={classTitleGroupStyle}>
        <Text variant="headingLg">{className ? `${className}에 학생 추가` : '학생 추가'}</Text>
        <Text variant="bodyMd" color="gray500" className={classSubtitleStyle}>
          {description}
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
            const isDisabled = enroll.isExisting(student.id)
            const isSelected = !isDisabled && enroll.selectedIds.includes(student.id)
            const schoolGrade = schoolGradeLabel(student)
            return (
              <div
                key={student.id}
                className={`${classRowStyle}${isSelected ? ` ${classRowSelectedStyle}` : ''}${isDisabled ? ` ${classRowDisabledStyle}` : ''}`}
                aria-disabled={isDisabled || undefined}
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
                <AffiliationLabel student={student} />
              </div>
            )
          })
        )}
      </div>
    </Modal>
  )
}
