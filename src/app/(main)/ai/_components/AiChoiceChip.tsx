'use client'

import type { KeyboardEvent } from 'react'
import * as styles from '../aiSettings.css'

type AiChoiceChipProps = {
  label: string
  selected: boolean
  disabled?: boolean
  role?: 'radio' | 'button'
  tabIndex?: number
  tour?: string
  onSelect: () => void
  onKeyDown?: (event: KeyboardEvent<HTMLButtonElement>) => void
}

export function AiChoiceChip({
  label,
  selected,
  disabled = false,
  role,
  tabIndex,
  tour,
  onSelect,
  onKeyDown,
}: AiChoiceChipProps) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={role === 'radio' ? selected : undefined}
      aria-pressed={role === 'radio' ? undefined : selected}
      tabIndex={tabIndex}
      disabled={disabled}
      className={`${styles.chip} ${selected ? styles.chipActive : styles.chipInactive}`}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      data-tour={tour}
    >
      {label}
    </button>
  )
}

export function moveRadio<T>(
  event: KeyboardEvent<HTMLButtonElement>,
  index: number,
  values: T[],
  onSelect: (value: T) => void,
) {
  const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown'
  const back = event.key === 'ArrowLeft' || event.key === 'ArrowUp'
  if (!forward && !back) return
  event.preventDefault()
  const next = (index + (forward ? 1 : -1) + values.length) % values.length
  onSelect(values[next])
}
