'use client'

import type { InputHTMLAttributes, ReactNode } from 'react'
import { MobileSmallButton } from '@/components/mobile/MobileKit'
import { MobileIcon } from '@/components/mobile/MobileUi'
import * as kit from '@/components/mobile/MobileKit.css'
import { MSG } from '../../_lib/meShared'
import * as styles from './MobileMe.css'

export function MeSection({
  title,
  action,
  gap,
  stacked = false,
  children,
}: {
  title: string
  action?: ReactNode
  gap?: 'md' | 'lg'
  stacked?: boolean
  children?: ReactNode
}) {
  return (
    <section className={styles.section} data-gap={gap} aria-label={title}>
      <div className={stacked ? styles.stackHead : styles.sectionHead}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

export function MeRow({
  label,
  hint,
  editLabel,
  onEdit,
  tour,
  children,
}: {
  label: string
  hint?: string
  editLabel?: string
  onEdit?: () => void
  tour?: string
  children: ReactNode
}) {
  return (
    <div className={styles.item} data-tour={tour}>
      <span className={styles.itemLabel}>{label}</span>
      <div className={styles.itemValue}>
        <span>{children}</span>
        {hint ? <p className={styles.caption}>{hint}</p> : null}
      </div>
      {onEdit ? (
        <button type="button" className={styles.editButton} aria-label={editLabel ?? `${label} 수정`} onClick={onEdit}>
          <MobileIcon name="pencil-16" size={16} />
        </button>
      ) : null}
    </div>
  )
}

export function MeField({
  label,
  onValue,
  ...rest
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'style' | 'onChange'> & {
  label: string
  onValue: (value: string) => void
}) {
  return (
    <label className={kit.field}>
      <span className={kit.fieldLabel}>{label}</span>
      <input className={kit.input} onChange={(event) => onValue(event.target.value)} {...rest} />
    </label>
  )
}

/** 본인 확인. 비밀번호가 없는 계정은 인증번호를 받는다. */
export function MeSecretField({
  hasPassword,
  value,
  onValue,
  sending,
  disabled,
  onSend,
}: {
  hasPassword: boolean
  value: string
  onValue: (value: string) => void
  sending: boolean
  disabled?: boolean
  onSend: () => void
}) {
  if (hasPassword) {
    return <MeField label={MSG.currentPassLabel} type="password" value={value} onValue={onValue} autoComplete="current-password" />
  }
  return (
    <div className={kit.field}>
      <span className={kit.fieldLabel}>{MSG.codeLabel}</span>
      <div className={styles.codeRow}>
        <input
          className={kit.input}
          type="text"
          inputMode="numeric"
          aria-label={MSG.codeLabel}
          placeholder="6자리"
          value={value}
          onChange={(event) => onValue(event.target.value.replace(/\D/g, '').slice(0, 6))}
          autoComplete="one-time-code"
        />
        <MobileSmallButton tone="gray" onClick={onSend} disabled={sending || disabled}>
          {sending ? '보내는 중…' : MSG.sendCode}
        </MobileSmallButton>
      </div>
    </div>
  )
}
