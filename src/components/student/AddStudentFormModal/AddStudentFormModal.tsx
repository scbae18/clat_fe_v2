'use client'

import Text from '@/components/common/Text'
import Input from '@/components/common/Input'
import Modal from '@/components/common/Modal'
import { useIsPhone } from '@/hooks/useIsPhone'
import MobileStudentForm from '../MobileStudentForm/MobileStudentForm'
import {
  useStudentFormModal,
  type StudentFormData,
} from '@/hooks/student/useStudentFormModal'
import {
  classChipGroupStyle,
  requiredMarkStyle,
  addParentButtonStyle,
  parentSendHintStyle,
  phoneHintStyle,
  createTitleStyle,
  createFormStyle,
  createFieldStyle,
  createLabelStyle,
  createInputStyle,
  splitRowStyle,
  createActionsStyle,
  createCancelButtonStyle,
  createConfirmRecipe,
  createChipRecipe,
} from './AddStudentFormModal.css'

export type { StudentFormData }

export interface AddStudentFormModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (data: StudentFormData) => void
  onBulkConfirm?: () => void
  /** 모바일 시트 머리의 엑셀 일괄 등록 버튼 */
  onOpenBulk?: () => void
  mode?: 'add' | 'edit'
  /** 수정 중인 학생. 본인 번호는 중복 안내에서 뺀다. */
  studentId?: number
  defaultValues?: Partial<StudentFormData>
}

export default function AddStudentFormModal({
  isOpen,
  onClose,
  onConfirm,
  onBulkConfirm,
  onOpenBulk,
  mode = 'add',
  studentId,
  defaultValues,
}: AddStudentFormModalProps) {
  const form = useStudentFormModal({
    isOpen,
    mode,
    studentId,
    defaultValues,
    onClose,
    onConfirm,
    onBulkConfirm,
  })
  const isEdit = mode === 'edit'
  const isPhone = useIsPhone()

  if (isPhone) return <MobileStudentForm open={isOpen} isEdit={isEdit} form={form} onBulk={onOpenBulk} />

  return (
    <Modal
      isOpen={isOpen}
      onClose={form.handleClose}
      size="panel"
      footer={
        <div className={createActionsStyle}>
          <button type="button" className={createCancelButtonStyle} onClick={form.handleClose}>
            취소
          </button>
          <button
            type="button"
            className={createConfirmRecipe({ enabled: form.canSubmit })}
            disabled={!form.canSubmit}
            onClick={() => void form.handleConfirm()}
          >
            {form.submitting ? '저장 중…' : isEdit ? '저장' : '추가'}
          </button>
        </div>
      }
    >
      <div className={createFormStyle}>
        <Text variant="headingMd" as="h2" className={createTitleStyle}>
          {isEdit ? '학생 정보 수정' : '학생 추가'}
        </Text>
        <div className={createFieldStyle}>
          <span className={createLabelStyle}>
            이름 <span className={requiredMarkStyle}>*</span>
          </span>
          <Input
            variant="default"
            className={createInputStyle}
            value={form.name}
            placeholder="예) 김민준"
            onChange={(e) => form.setName(e.target.value)}
          />
        </div>
        <div className={createFieldStyle}>
          <span className={createLabelStyle}>학생 전화</span>
          <Input
            variant="default"
            className={createInputStyle}
            value={form.phone}
            placeholder="010-0000-0000"
            onChange={(e) => form.setPhone(e.target.value)}
          />
          {form.studentPhoneHint ? <p className={phoneHintStyle}>{form.studentPhoneHint}</p> : null}
        </div>
        <div className={createFieldStyle}>
          <span className={createLabelStyle}>학부모 전화</span>
          <Input
            variant="default"
            className={createInputStyle}
            value={form.parentPhone}
            placeholder="010-0000-0000"
            onChange={(e) => form.setParentPhone(e.target.value)}
          />
          {form.parentPhoneHint ? <p className={phoneHintStyle}>{form.parentPhoneHint}</p> : null}
          {isEdit && form.showSecondParent ? (
            <>
              <Input
                variant="default"
                className={createInputStyle}
                value={form.parentPhone2}
                placeholder="010-0000-0000"
                onChange={(e) => form.setParentPhone2(e.target.value)}
              />
              {form.parentPhone2Hint ? <p className={phoneHintStyle}>{form.parentPhone2Hint}</p> : null}
              <p className={parentSendHintStyle}>
                알림톡 발송 시, 등록된 학부모 모두에게 발송됩니다
              </p>
            </>
          ) : isEdit ? (
            <button type="button" className={addParentButtonStyle} onClick={form.openSecondParent}>
              학부모 추가하기
            </button>
          ) : null}
        </div>
        <div className={splitRowStyle}>
          <div className={createFieldStyle}>
            <span className={createLabelStyle}>학교</span>
            <Input
              variant="default"
              className={createInputStyle}
              value={form.schoolName}
              placeholder="예) 클랫고"
              onChange={(e) => form.setSchoolName(e.target.value)}
            />
          </div>
          <div className={createFieldStyle}>
            <span className={createLabelStyle}>학년</span>
            <Input
              variant="default"
              className={createInputStyle}
              value={form.grade}
              placeholder="예) 2학년"
              onChange={(e) => form.setGrade(e.target.value)}
            />
          </div>
        </div>
        <div className={createFieldStyle}>
          <span className={createLabelStyle}>소속 반</span>
          <div className={classChipGroupStyle}>
            {form.classes.map((cls) => (
              <button
                key={cls.id}
                type="button"
                className={createChipRecipe({ selected: form.selectedClassIds.includes(cls.id) })}
                onClick={() => form.toggleClass(cls.id)}
              >
                {cls.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  )
}
