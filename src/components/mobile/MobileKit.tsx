'use client'

import { Fragment, type ButtonHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react'
import { MobileIcon, MobileSheet } from './MobileUi'
import * as styles from './MobileKit.css'

type Tone = 'brand' | 'success' | 'warning' | 'error'

export function MobileAppBar({
  title,
  onBack,
  backIcon = 'back',
  children,
}: {
  title: ReactNode
  onBack?: () => void
  backIcon?: string
  children?: ReactNode
}) {
  return (
    <header className={styles.appBar} data-back={onBack ? 'true' : 'false'}>
      {onBack ? (
        <button type="button" className={styles.appBack} aria-label="뒤로" onClick={onBack}>
          <MobileIcon name={backIcon} size={24} />
        </button>
      ) : null}
      <h1 className={styles.appTitle}>{title}</h1>
      {children}
    </header>
  )
}

type NativeButton = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'style' | 'type'>

export function MobileSmallButton({
  tone = 'primary',
  full = false,
  compact = false,
  ...rest
}: NativeButton & { tone?: keyof typeof styles.smallButton; full?: boolean; compact?: boolean }) {
  return (
    <button
      type="button"
      className={`${styles.smallButtonBase} ${styles.smallButton[tone]}${compact ? ` ${styles.compactButton}` : ''}`}
      data-full={full ? 'true' : undefined}
      {...rest}
    />
  )
}

export function MobileTextButton({
  icon,
  muted = false,
  children,
  ...rest
}: NativeButton & { icon?: string; muted?: boolean }) {
  return (
    <button type="button" className={styles.textButton} data-tone={muted ? 'muted' : undefined} {...rest}>
      {icon ? <MobileIcon name={icon} size={16} /> : null}
      {children}
    </button>
  )
}

export function MobileIconButton({
  icon,
  label,
  size = 16,
  ...rest
}: NativeButton & { icon: string; label: string; size?: number }) {
  return (
    <button type="button" className={styles.iconButton} aria-label={label} {...rest}>
      <MobileIcon name={icon} size={size} />
    </button>
  )
}

export function MobileChip({
  on,
  tone = 'brand',
  large = false,
  ...rest
}: NativeButton & { on: boolean; tone?: Tone; large?: boolean }) {
  return (
    <button
      type="button"
      className={styles.chip}
      aria-pressed={on}
      data-tone={tone}
      data-size={large ? 'lg' : undefined}
      {...rest}
    />
  )
}

export function MobileBadge({ tone, children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={styles.badge} data-tone={tone}>
      {children}
    </span>
  )
}

export function MobileSearch({
  value,
  onChange,
  placeholder,
}: {
  value: string
  onChange: (value: string) => void
  placeholder: string
}) {
  return (
    <label className={styles.search}>
      <MobileIcon name="search" size={16} />
      <input
        type="search"
        className={styles.searchInput}
        value={value}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}

export function MobileToggle({
  on,
  label,
  disabled,
  onChange,
}: {
  on: boolean
  label: string
  disabled?: boolean
  onChange: () => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      className={styles.toggle}
      disabled={disabled}
      onClick={onChange}
    >
      <span className={styles.toggleKnob} />
    </button>
  )
}

export function MobileCheck({ on, size = 20 }: { on: boolean; size?: 16 | 20 }) {
  return (
    <span className={styles.check} data-on={on} data-size={size} aria-hidden>
      {on ? <MobileIcon name={`check-${size}`} size={size} /> : null}
    </span>
  )
}

export function MobileMeta({ items }: { items: Array<string | null | undefined> }) {
  const shown = items.filter((item): item is string => Boolean(item))
  if (shown.length === 0) return null
  return (
    <span className={styles.meta}>
      {shown.map((item, index) => (
        <Fragment key={index}>
          {index > 0 ? <span className={styles.metaBar} aria-hidden /> : null}
          <span className={styles.metaItem}>{item}</span>
        </Fragment>
      ))}
    </span>
  )
}

export function MobileOption({
  on,
  name,
  onSelect,
  children,
}: {
  on: boolean
  name: string
  onSelect: () => void
  children?: ReactNode
}) {
  return (
    <button type="button" role="radio" aria-checked={on} className={styles.option} onClick={onSelect}>
      <span className={styles.radio} data-on={on} aria-hidden />
      <span className={styles.optionName}>{name}</span>
      {children}
    </button>
  )
}

export function MobileCheckRow({
  on,
  name,
  meta,
  disabled,
  onToggle,
}: {
  on: boolean
  name: string
  meta?: string
  disabled?: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      className={styles.checkRow}
      disabled={disabled}
      onClick={onToggle}
    >
      <MobileCheck on={on} />
      <span className={styles.checkName}>{name}</span>
      {meta ? <span className={styles.checkMeta}>{meta}</span> : null}
    </button>
  )
}

export function MobileProgress({
  percent,
  done = false,
  large = false,
}: {
  percent: number
  done?: boolean
  large?: boolean
}) {
  const value = Math.max(0, Math.min(100, percent))
  const height = large ? 12 : 8
  return (
    <div
      className={styles.progress}
      data-tone={done ? 'success' : undefined}
      data-size={large ? 'lg' : undefined}
      role="progressbar"
      aria-label="진행률"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value)}
    >
      <svg className={styles.progressFill} width="100%" height={height} aria-hidden>
        <rect width={`${value}%`} height={height} rx={height / 2} fill="currentColor" />
      </svg>
    </div>
  )
}

export function MobileNotice({
  tone,
  title,
  children,
}: {
  tone?: 'warning' | 'brand' | 'gray'
  title?: ReactNode
  children?: ReactNode
}) {
  return (
    <div className={styles.notice} data-tone={tone}>
      {title ? <p className={styles.noticeTitle}>{title}</p> : null}
      {typeof children === 'string' ? <p className={styles.noticeText}>{children}</p> : children}
    </div>
  )
}

export interface MobileMenuItem {
  label: string
  danger?: boolean
  disabled?: boolean
  onSelect: () => void
}

export function MobileMenuSheet({
  open,
  title,
  items,
  onClose,
}: {
  open: boolean
  title: string
  items: MobileMenuItem[]
  onClose: () => void
}) {
  return (
    <MobileSheet open={open} onClose={onClose} label={title} title={title} gap="md">
      <div className={styles.menuList}>
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            className={styles.menuItem}
            data-tone={item.danger ? 'danger' : undefined}
            disabled={item.disabled}
            onClick={() => {
              onClose()
              item.onSelect()
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </MobileSheet>
  )
}

export function MobilePillButton({ primary = false, ...rest }: NativeButton & { primary?: boolean }) {
  return <button type="button" className={styles.pillButton} data-tone={primary ? 'primary' : undefined} {...rest} />
}

export function MobileChoiceCard({
  on,
  title,
  text,
  tour,
  onSelect,
}: {
  on: boolean
  title: string
  text: string
  tour?: string
  onSelect: () => void
}) {
  return (
    <button type="button" role="radio" aria-checked={on} className={styles.choiceCard} data-tour={tour} onClick={onSelect}>
      <span className={styles.choiceTitle}>{title}</span>
      <span className={styles.choiceText}>{text}</span>
    </button>
  )
}

/** 내용 길이만큼 늘어나는 입력칸. 글꼴과 여백은 className으로 준다. */
export function MobileGrowText({
  className,
  value,
  ...rest
}: Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'style' | 'rows' | 'value'> & { value: string }) {
  return (
    <span className={className ? `${styles.grow} ${className}` : styles.grow}>
      <span className={styles.growMirror} aria-hidden>
        {`${value || rest.placeholder || ''} `}
      </span>
      <textarea className={styles.growInput} rows={1} value={value} {...rest} />
    </span>
  )
}