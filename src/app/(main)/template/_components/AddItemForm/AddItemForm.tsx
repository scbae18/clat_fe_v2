'use client'

import { useState } from 'react'
import Input from '@/components/common/Input'
import Text from '@/components/common/Text'
import Button from '@/components/common/Button'
import NumberIcon from '@/assets/icons/icon-item-number.svg'
import TextIcon from '@/assets/icons/icon-item-text.svg'
import SelectIcon from '@/assets/icons/icon-item-select.svg'
import CheckIcon from '@/assets/icons/icon-item-check.svg'
import CloseIcon from '@/assets/icons/icon-close.svg'
import InfoIcon from '@/assets/icons/icon-item-info.svg'
import {
  formStyle,
  panelInputStyle,
  modalFormStyle,
  modalShellStyle,
  panelFieldsStyle,
  fieldStyle,
  modalFieldStyle,
  labelStyle,
  modalLabelStyle,
  requiredMarkStyle,
  typeGridStyle,
  typeCardRecipe,
  modalTypeCardRecipe,
  typeIconRecipe,
  typeCardTitleStyle,
  modalTypeCardTitleStyle,
  modalTypeIconRecipe,
  modalTypeNameStyle,
  modalTypeNameSelectedStyle,
  typeCardDescStyle,
  modalTypeDescStyle,
  modalTypeDescSelectedStyle,
  tagInputContainerStyle,
  tagStyle,
  tagRemoveButtonStyle,
  tagInputStyle,
  completionInfoStyle,
  completionInfoTitleStyle,
  completionInfoListStyle,
  infoTitleRowStyle,
  scoreInfoStyle,
  scoreInfoLineStyle,
  actionsStyle,
  modalCancelStyle,
  modalSubmitStyle,
} from './AddItemForm.css'

type ItemTypeId = 'number' | 'text' | 'choice' | 'completion'

const PANEL_TYPES: Array<{ id: ItemTypeId; name: string; desc: string }> = [
  { id: 'number', name: '점수형', desc: '예: 시험·쪽지시험' },
  { id: 'text', name: '텍스트형', desc: '예: 메모, 숙제 범위' },
  { id: 'choice', name: '선택형', desc: '선택지를 직접 만들어요' },
  { id: 'completion', name: '완료형', desc: '완료 / 미완료' },
]

const MODAL_TYPES: Array<{ id: ItemTypeId; name: string; desc: string }> = [
  { id: 'number', name: '점수형', desc: '예: 시험·쪽지시험' },
  { id: 'text', name: '텍스트형', desc: '예: 메모, 숙제 범위' },
  { id: 'choice', name: '선택형', desc: '선택지를 직접 만들어요' },
  { id: 'completion', name: '완료형', desc: '완료 / 미완료' },
]

interface AddItemFormProps {
  onAdd: (label: string, type: string, choices?: string[]) => void
  onCancel: () => void
  appearance?: 'panel' | 'modal'
}

export default function AddItemForm({ onAdd, onCancel, appearance = 'panel' }: AddItemFormProps) {
  const isModal = appearance === 'modal'
  const itemTypes = isModal ? MODAL_TYPES : PANEL_TYPES
  const [label, setLabel] = useState('')
  const [selectedType, setSelectedType] = useState<ItemTypeId | null>(null)
  const [choices, setChoices] = useState<string[]>([])
  const [choiceInput, setChoiceInput] = useState('')

  const addChoice = (value: string) => {
    const trimmed = value.trim()
    if (trimmed) setChoices((prev) => [...prev, trimmed])
  }

  const handleChoiceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value.endsWith(',')) {
      addChoice(value.slice(0, -1))
      setChoiceInput('')
    } else {
      setChoiceInput(value)
    }
  }

  const handleChoiceKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      e.preventDefault()
      addChoice(choiceInput)
      setChoiceInput('')
    }
  }

  const removeChoice = (index: number) => {
    setChoices((prev) => prev.filter((_, i) => i !== index))
  }

  const handleAdd = () => {
    if (!label.trim() || !selectedType) return
    const finalChoices =
      selectedType === 'choice'
        ? [...choices, ...(choiceInput.trim() ? [choiceInput.trim()] : [])]
        : undefined
    onAdd(label.trim(), selectedType, finalChoices)
  }

  return (
    <div className={isModal ? modalShellStyle : formStyle} data-tour="template-individual-form">
      <div className={isModal ? modalFormStyle : panelFieldsStyle}>
      {isModal ? (
        <Text variant="headingMd" as="h2">
          항목 추가
        </Text>
      ) : null}
      <div className={isModal ? modalFieldStyle : fieldStyle}>
        <span className={isModal ? modalLabelStyle : labelStyle}>
          항목 이름 <span className={requiredMarkStyle}>*</span>
        </span>
        <Input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="예) 금요일 과제"
          className={isModal ? undefined : panelInputStyle}
        />
      </div>

      <div className={isModal ? modalFieldStyle : fieldStyle}>
        <span className={isModal ? modalLabelStyle : labelStyle}>
          항목 타입{isModal ? null : <span className={requiredMarkStyle}> *</span>}
        </span>
        <div className={typeGridStyle}>
          {itemTypes.map((type) => {
            const isSelected = selectedType === type.id
            return (
              <button
                key={type.id}
                type="button"
                className={
                  isModal
                    ? modalTypeCardRecipe({ selected: isSelected })
                    : typeCardRecipe({ selected: isSelected })
                }
                onClick={() => setSelectedType(type.id)}
                data-tour={`template-type-${type.id}`}
              >
                <div className={isModal ? modalTypeCardTitleStyle : typeCardTitleStyle}>
                  <span
                    className={
                      isModal
                        ? modalTypeIconRecipe({ selected: isSelected })
                        : typeIconRecipe({ selected: isSelected })
                    }
                  >
                    {type.id === 'number' && <NumberIcon width={18} height={18} />}
                    {type.id === 'text' && <TextIcon width={18} height={18} />}
                    {type.id === 'choice' && <SelectIcon width={18} height={18} />}
                    {type.id === 'completion' && <CheckIcon width={18} height={18} />}
                  </span>
                  {isModal ? (
                    <span className={isSelected ? modalTypeNameSelectedStyle : modalTypeNameStyle}>
                      {type.name}
                    </span>
                  ) : (
                    type.name
                  )}
                </div>
                <div
                  className={
                    isModal
                      ? isSelected
                        ? modalTypeDescSelectedStyle
                        : modalTypeDescStyle
                      : typeCardDescStyle
                  }
                >
                  {type.desc}
                </div>
              </button>
            )
          })}
        </div>

        {selectedType === 'choice' && (
          <div className={tagInputContainerStyle}>
            {choices.map((choice, i) => (
              <span key={i} className={tagStyle}>
                {choice}
                <button className={tagRemoveButtonStyle} onClick={() => removeChoice(i)}>
                  <CloseIcon width={12} height={12} />
                </button>
              </span>
            ))}
            <input
              className={tagInputStyle}
              value={choiceInput}
              onChange={handleChoiceChange}
              onKeyDown={handleChoiceKeyDown}
              placeholder={'\uC27C\uD45C\uB85C \uAD6C\uBD84'}
            />
          </div>
        )}

        {selectedType === 'number' && (
          <div className={scoreInfoStyle}>
            <div className={infoTitleRowStyle}>
              <InfoIcon width={13.616} height={13.616} />
              <span className={completionInfoTitleStyle}>점수형은 이런 기능을 지원해요</span>
            </div>
            <p className={scoreInfoLineStyle}>· 수업 입력 화면에서 반 평균·최고점을 바로 확인해요</p>
            <p className={scoreInfoLineStyle}>· 학습 대시보드에서 점수 변화를 보여줘요</p>
          </div>
        )}

        {selectedType === 'completion' && (
          <div className={completionInfoStyle}>
            <div className={infoTitleRowStyle}>
              <InfoIcon width={13.616} height={13.616} />
              <span className={completionInfoTitleStyle}>
                {'\uC644\uB8CC\uD615\uC740 \uC774\uB7F0 \uAE30\uB2A5\uC744 \uC9C0\uC6D0\uD574\uC694'}
              </span>
            </div>
            <ul className={completionInfoListStyle}>
              <li>{'\uBBF8\uC644\uB8CC \uD559\uC0DD \uC790\uB3D9 \uBD84\uB958'}</li>
              <li>{'\uD559\uC0DD \uAD00\uB9AC \uD0ED\uC5D0\uC11C \uD55C\uB208\uC5D0 \uD655\uC778'}</li>
            </ul>
          </div>
        )}
      </div>
      </div>

      <div className={actionsStyle}>
        <Button
          variant="ghost"
          size="form"
          fullWidth
          className={modalCancelStyle}
          onClick={onCancel}
        >
          취소
        </Button>
        <Button
          variant="primary"
          size="form"
          fullWidth
          className={modalSubmitStyle}
          onClick={handleAdd}
          disabled={!label.trim() || !selectedType}
          data-tour="template-individual-submit"
        >
          추가
        </Button>
      </div>
    </div>
  )
}
