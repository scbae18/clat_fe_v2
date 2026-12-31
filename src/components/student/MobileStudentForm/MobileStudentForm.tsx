'use client'

import { useId, useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { MobileActions, MobileButton, MobileIcon, MobileSheet } from '@/components/mobile/MobileUi'
import { MobileOption, MobileSmallButton, MobileTextButton } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import type { useStudentFormModal } from '@/hooks/student/useStudentFormModal'
import { normalizeKoreanMobile } from '@/lib/phone'
import * as styles from './MobileStudentForm.css'

export const DAY_OPTIONS = [
  { label: '월', value: 1 },
  { label: '화', value: 2 },
  { label: '수', value: 3 },
  { label: '목', value: 4 },
  { label: '금', value: 5 },
  { label: '토', value: 6 },
  { label: '일', value: 0 },
]

function Label({ text, required, htmlFor }: { text: string; required?: boolean; htmlFor?: string }) {
  return (
    <label className={styles.label} htmlFor={htmlFor}>
      {text}
      {required ? (
        <span className={styles.required} aria-hidden>
          *
        </span>
      ) : null}
    </label>
  )
}

export function FormGroup({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <div className={styles.field} role="group" aria-label={label}>
      <Label text={label} required={required} />
      {children}
    </div>
  )
}

export function FormInput({
  label,
  required,
  hint,
  warn = false,
  onValue,
  children,
  ...rest
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'style' | 'onChange'> & {
  label: string
  hint?: string | null
  warn?: boolean
  onValue: (value: string) => void
}) {
  const id = useId()
  return (
    <div className={styles.field}>
      <Label text={label} required={required} htmlFor={id} />
      <input
        id={id}
        className={styles.input}
        data-warn={warn}
        aria-required={required}
        aria-describedby={hint ? `${id}-hint` : undefined}
        onChange={(event) => onValue(event.target.value)}
        {...rest}
      />
      {hint ? (
        <p id={`${id}-hint`} className={styles.hint} data-warn={warn}>
          {hint}
        </p>
      ) : null}
      {children}
    </div>
  )
}

export function FormChip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className={styles.chip} aria-pressed={on} onClick={onClick}>
      {children}
    </button>
  )
}

export function DayPicker({ value, onToggle }: { value: number[]; onToggle: (day: number) => void }) {
  return (
    <div className={styles.days}>
      {DAY_OPTIONS.map((day) => (
        <FormChip key={day.value} on={value.includes(day.value)} onClick={() => onToggle(day.value)}>
          {day.label}
        </FormChip>
      ))}
    </div>
  )
}

export function FormSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: Array<{ label: string; value: string }>
  onChange: (value: string) => void
}) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const selected = options.find((option) => option.value === value)
  return (
    <div className={styles.field}>
      <Label text={label} htmlFor={id} />
      <button
        id={id}
        type="button"
        className={styles.selectButton}
        aria-haspopup="dialog"
        aria-expanded={open}
        data-empty={value === ''}
        onClick={() => setOpen(true)}
      >
        <span className={styles.selectValue}>{selected?.label ?? ''}</span>
        <MobileIcon name="chevron-down-sub" size={16} />
      </button>
      <MobileSheet open={open} onClose={() => setOpen(false)} label={label} title={label} gap="md">
        <div className={kit.optionList} role="radiogroup" aria-label={label}>
          {options.map((option) => (
            <MobileOption
              key={option.value || 'none'}
              on={option.value === value}
              name={option.label}
              onSelect={() => {
                onChange(option.value)
                setOpen(false)
              }}
            />
          ))}
        </div>
      </MobileSheet>
    </div>
  )
}

/** 같은 번호 안내는 모바일 디자인 문구로 보여 준다. */
function phoneNotice(value: string, hint: string | null) {
  if (!hint) return { hint: null, warn: false }
  if (!value.trim()) return { hint, warn: false }
  if (!normalizeKoreanMobile(value)) return { hint, warn: true }
  const text = hint.includes('형제자매')
    ? hint.replace('같은 번호예요. ', '같은 번호예요.\n')
    : `${hint} 번호를 다시 확인해 주세요.`
  return { hint: text, warn: true }
}

function PhoneInput({ label, value, hint, onValue }: { label: string; value: string; hint: string | null; onValue: (v: string) => void }) {
  return (
    <input
      className={styles.input}
      type="tel"
      inputMode="numeric"
      aria-label={label}
      placeholder="010-0000-0000"
      value={value}
      data-warn={phoneNotice(value, hint).warn}
      onChange={(event) => onValue(event.target.value)}
    />
  )
}

function PhoneHint({ value, hint }: { value: string; hint: string | null }) {
  const notice = phoneNotice(value, hint)
  return notice.hint ? (
    <p className={styles.hint} data-warn={notice.warn}>
      {notice.hint}
    </p>
  ) : null
}

export default function MobileStudentForm({
  open,
  isEdit,
  form,
  onBulk,
}: {
  open: boolean
  isEdit: boolean
  form: ReturnType<typeof useStudentFormModal>
  onBulk?: () => void
}) {
  const title = isEdit ? '학생 정보 수정' : '학생 추가'
  return (
    <MobileSheet
      open={open}
      onClose={form.handleClose}
      label={title}
      title={title}
      action={
        onBulk ? (
          <MobileSmallButton
            tone="soft"
            compact
            data-tour="students-bulk"
            onClick={() => {
              form.handleClose()
              onBulk()
            }}
          >
            엑셀로 일괄 등록
          </MobileSmallButton>
        ) : null
      }
      footer={
        <MobileActions>
          <MobileButton tone="gray" onClick={form.handleClose}>
            취소
          </MobileButton>
          <MobileButton disabled={!form.canSubmit} onClick={() => void form.handleConfirm()}>
            {form.submitting ? '저장 중…' : isEdit ? '저장' : '추가'}
          </MobileButton>
        </MobileActions>
      }
    >
      <FormInput label="이름" required value={form.name} placeholder="예) 김민준" onValue={form.setName} />
      <FormInput
        label="학생 전화"
        type="tel"
        inputMode="numeric"
        value={form.phone}
        placeholder="010-0000-0000"
        onValue={form.setPhone}
        {...phoneNotice(form.phone, form.studentPhoneHint)}
      />
      <FormInput
        label="학부모 전화"
        type="tel"
        inputMode="numeric"
        value={form.parentPhone}
        placeholder="010-0000-0000"
        onValue={form.setParentPhone}
        {...phoneNotice(form.parentPhone, form.parentPhoneHint)}
      >
        {isEdit && form.showSecondParent ? (
          <>
            <PhoneInput label="두 번째 학부모 전화" value={form.parentPhone2} hint={form.parentPhone2Hint} onValue={form.setParentPhone2} />
            <PhoneHint value={form.parentPhone2} hint={form.parentPhone2Hint} />
            <p className={styles.hint}>알림톡 발송 시, 등록된 학부모 모두에게 발송됩니다</p>
          </>
        ) : isEdit ? (
          <span className={styles.start}>
            <MobileTextButton icon="plus-16" onClick={form.openSecondParent}>
              학부모 추가하기
            </MobileTextButton>
          </span>
        ) : null}
      </FormInput>
      <div className={styles.pair}>
        <FormInput label="학교" value={form.schoolName} placeholder="예) 클랫고" onValue={form.setSchoolName} />
        <FormInput label="학년" value={form.grade} placeholder="예) 2학년" onValue={form.setGrade} />
      </div>
      {form.classes.length > 0 ? (
        <FormGroup label="소속 반">
          <div className={styles.chips}>
            {form.classes.map((cls) => (
              <FormChip key={cls.id} on={form.selectedClassIds.includes(cls.id)} onClick={() => form.toggleClass(cls.id)}>
                {cls.name}
              </FormChip>
            ))}
          </div>
        </FormGroup>
      ) : null}
    </MobileSheet>
  )
}
