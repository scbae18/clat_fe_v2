import { trackStyle, thumbStyle } from './Toggle.css'

interface ToggleProps {
  checked: boolean
  onChange: () => void
  disabled?: boolean
  /** 켜진 모양은 유지하고 누름만 막는다 */
  readOnly?: boolean
}

export default function Toggle({ checked, onChange, disabled = false, readOnly = false }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-readonly={readOnly || undefined}
      data-checked={checked}
      data-disabled={disabled}
      data-readonly={readOnly || undefined}
      className={trackStyle}
      onClick={disabled || readOnly ? undefined : onChange}
    >
      <span className={thumbStyle} />
    </button>
  )
}
