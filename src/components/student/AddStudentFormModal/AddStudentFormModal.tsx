'use client'

import Text from '@/components/common/Text'
import Input from '@/components/common/Input'
import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'
import {
  useStudentFormModal,
  type StudentFormData,
} from '@/hooks/student/useStudentFormModal'
import {
  fieldGroupStyle,
  fieldStyle,
  labelStyle,
  classChipGroupStyle,
  classChipRecipe,
  headerStyle,
  requiredMarkStyle,
  actionsStyle,
  addParentButtonStyle,
  parentSendHintStyle,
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
  mode?: 'add' | 'edit'
  defaultValues?: Partial<StudentFormData>
}

export default function AddStudentFormModal({
  isOpen,
  onClose,
  onConfirm,
  onBulkConfirm,
  mode = 'add',
  defaultValues,
}: AddStudentFormModalProps) {
  const form = useStudentFormModal({
    isOpen,
    mode,
    defaultValues,
    onClose,
    onConfirm,
    onBulkConfirm,
  })

  if (mode === 'add') {
    return (
      <Modal isOpen={isOpen} onClose={form.handleClose} size="panel">
        <div className={createFormStyle}>
          <Text variant="headingMd" as="h2" className={createTitleStyle}>
            학생 추가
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
                placeholder="예) 고2"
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
              {form.submitting ? '저장 중…' : '추가'}
            </button>
          </div>
        </div>
      </Modal>
    )
  }

  return (
    <Modal isOpen={isOpen} onClose={form.handleClose} size="md">
      <div className={headerStyle}>
        <Text variant="headingLg" as="h2">
          {mode === 'add' ? '학생 등록' : '학생 정보 수정'}
        </Text>
        {mode === 'add' && (
          <>
            <input
              ref={form.fileInputRef}
              type="file"
              accept=".xlsx,.xls"
              style={{ display: 'none' }}
              onChange={(e) => void form.handleExcelUpload(e)}
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => form.fileInputRef.current?.click()}
              disabled={form.isBulkLoading}
            >
              {form.isBulkLoading ? '업로드 중...' : '엑셀로 일괄 등록'}
            </Button>
          </>
        )}
      </div>
      <div className={fieldGroupStyle}>
        <div className={fieldStyle}>
          <span className={labelStyle}>
            학생명 <span className={requiredMarkStyle}>*</span>
          </span>
          <Input variant="gray" value={form.name} onChange={(e) => form.setName(e.target.value)} />
        </div>
        <div className={fieldStyle}>
          <span className={labelStyle}>학생 전화번호</span>
          <Input
            variant="gray"
            value={form.phone}
            placeholder="숫자만 입력"
            onChange={(e) => form.setPhone(e.target.value)}
          />
        </div>
        <div className={fieldStyle}>
          <span className={labelStyle}>학부모 전화번호</span>
          <Input
            variant="gray"
            value={form.parentPhone}
            placeholder="숫자만 입력"
            onChange={(e) => form.setParentPhone(e.target.value)}
          />
          {form.showSecondParent ? (
            <>
              <Input
                variant="gray"
                value={form.parentPhone2}
                placeholder="숫자만 입력"
                onChange={(e) => form.setParentPhone2(e.target.value)}
              />
              <p className={parentSendHintStyle}>
                알림톡 발송 시, 등록된 학부모 모두에게 발송됩니다
              </p>
            </>
          ) : (
            <button type="button" className={addParentButtonStyle} onClick={form.openSecondParent}>
              학부모 추가하기
            </button>
          )}
        </div>
        <div className={fieldStyle}>
          <span className={labelStyle}>학교명</span>
          <Input
            variant="gray"
            value={form.schoolName}
            onChange={(e) => form.setSchoolName(e.target.value)}
          />
        </div>
        <div className={fieldStyle}>
          <span className={labelStyle}>학년</span>
          <Input
            variant="gray"
            value={form.grade}
            placeholder="예: 2학년, 3학년"
            onChange={(e) => form.setGrade(e.target.value)}
          />
        </div>
        <div className={fieldStyle}>
          <span className={labelStyle}>소속 반</span>
          <div className={classChipGroupStyle}>
            {form.classes.map((cls) => (
              <button
                key={cls.id}
                type="button"
                className={classChipRecipe({ selected: form.selectedClassIds.includes(cls.id) })}
                onClick={() => form.toggleClass(cls.id)}
              >
                {cls.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className={actionsStyle}>
        <Button variant="ghost" size="lg" fullWidth onClick={form.handleClose}>
          취소
        </Button>
        <Button
          variant="primary"
          size="lg"
          fullWidth
          disabled={!form.canSubmit}
          onClick={() => void form.handleConfirm()}
        >
          {form.submitting ? '저장 중…' : mode === 'add' ? '등록하기' : '저장'}
        </Button>
      </div>
    </Modal>
  )
}
