'use client'

import { useEffect, useState } from 'react'
import Text from '@/components/common/Text'
import Input from '@/components/common/Input'
import useToggleArray from '@/hooks/useToggleArray'
import Modal from '@/components/common/Modal'
import Dropdown from '@/components/common/Dropdown'
import { templateService, type Template } from '@/services/template'
import {
  titleStyle,
  formStyle,
  fieldStyle,
  labelStyle,
  requiredMarkStyle,
  fieldInputStyle,
  dayGroupStyle,
  dayButtonRecipe,
  templateTriggerStyle,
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
  const [name, setName] = useState('')
  const [templateId, setTemplateId] = useState<number | null>(null)
  const [templates, setTemplates] = useState<Template[]>([])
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
    return () => {
      cancelled = true
    }
  }, [isOpen, defaultValues, mode, setSelectedDays])

  const handleClose = () => {
    setAcademyName('')
    setName('')
    setTemplateId(null)
    resetDays()
    onClose()
  }

  const canSubmit = Boolean(academyName.trim() && name.trim() && selectedDays.length > 0)

  const handleConfirm = () => {
    if (!canSubmit) return
    onConfirm({
      academyName,
      name,
      dayOfWeek: selectedDays,
      defaultTemplateId: mode === 'add' ? templateId : null,
    })
    handleClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="panel" allowOverflow>
      <div className={formStyle}>
        <Text variant="headingMd" as="h2" className={titleStyle}>
          {mode === 'add' ? '반 추가' : '반 정보 수정'}
        </Text>
        <div className={fieldStyle}>
          <span className={labelStyle}>
            학원명 <span className={requiredMarkStyle}>*</span>
          </span>
          <Input
            variant="default"
            className={fieldInputStyle}
            value={academyName}
            onChange={(e) => setAcademyName(e.target.value)}
            placeholder="예) OO학원"
          />
        </div>
        <div className={fieldStyle}>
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
          <div className={fieldStyle}>
            <span className={labelStyle}>기본 수업 템플릿</span>
            <Dropdown
              fullWidth
              ariaLabel="기본 수업 템플릿"
              placeholder="선택 안 함"
              triggerClassName={templateTriggerStyle}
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
          </div>
        ) : null}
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
      </div>
    </Modal>
  )
}
