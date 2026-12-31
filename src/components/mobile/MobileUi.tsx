'use client'

import { useEffect, useRef, type ReactNode, type TouchEvent } from 'react'
import { createPortal } from 'react-dom'
import { useRegisterModal } from '@/components/common/Modal/useRegisterModal'
import { useUiStore } from '@/stores/uiStore'
import { useUserStore } from '@/stores/userStore'
import * as styles from './MobileUi.css'

export function MobileIcon({ name, size, className }: { name: string; size: number; className?: string }) {
  return (
    <img
      src={`/mobile/${name}.svg`}
      alt=""
      width={size}
      height={size}
      className={className ? `${styles.icon} ${className}` : styles.icon}
      draggable={false}
    />
  )
}

/** 열린 순서대로 쌓아 Escape가 맨 위 창만 닫게 한다. */
const openStack: Array<{ close: () => void }> = []

function onEscape(event: KeyboardEvent) {
  if (event.key !== 'Escape' || event.defaultPrevented) return
  if (document.querySelector('[role="dialog"][aria-modal="false"]')) return
  openStack[openStack.length - 1]?.close()
}

export function useMobileLayer(open: boolean, onClose: () => void) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef(onClose)
  useRegisterModal(open)

  useEffect(() => {
    closeRef.current = onClose
  })

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const layer = { close: () => closeRef.current() }
    if (openStack.length === 0) window.addEventListener('keydown', onEscape, true)
    openStack.push(layer)
    panelRef.current?.focus({ preventScroll: true })
    return () => {
      openStack.splice(openStack.indexOf(layer), 1)
      if (openStack.length === 0) window.removeEventListener('keydown', onEscape, true)
      if (previous?.isConnected) previous.focus({ preventScroll: true })
    }
  }, [open])

  return panelRef
}

interface MobileSheetProps {
  open: boolean
  onClose: () => void
  label: string
  title?: ReactNode
  /** 제목 옆 보조 글자 */
  aside?: ReactNode
  /** 닫기 버튼 왼쪽 버튼 */
  action?: ReactNode
  /** 제목 아래 설명 */
  subtitle?: ReactNode
  hideClose?: boolean
  surface?: 'white' | 'page'
  tour?: string
  gap?: 'md' | 'lg'
  footer?: ReactNode
  children: ReactNode
}

export function MobileSheet({
  open,
  onClose,
  label,
  title,
  aside,
  action,
  subtitle,
  hideClose = false,
  surface = 'white',
  tour,
  gap = 'lg',
  footer,
  children,
}: MobileSheetProps) {
  const panelRef = useMobileLayer(open, onClose)
  const dragStart = useRef<number | null>(null)

  if (!open) return null

  const onTouchStart = (event: TouchEvent) => {
    dragStart.current = event.touches[0]?.clientY ?? null
  }
  const onTouchEnd = (event: TouchEvent) => {
    const end = event.changedTouches[0]?.clientY
    if (dragStart.current != null && end != null && end - dragStart.current > 48) onClose()
    dragStart.current = null
  }

  return createPortal(
    <div
      className={styles.overlay}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        className={`${styles.sheet} ${styles.sheetGap[gap]}${surface === 'page' ? ` ${styles.sheetPage}` : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        data-tour={tour}
      >
        <div className={styles.handleArea} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} aria-hidden>
          <span className={styles.handle} />
        </div>
        {title ? (
          <div className={aside || subtitle ? `${styles.sheetHead} ${styles.sheetHeadTop}` : styles.sheetHead}>
            {aside || subtitle ? (
              <div className={hideClose ? `${styles.sheetCopy} ${styles.sheetCopyWide}` : styles.sheetCopy}>
                <div className={styles.sheetTitleRow}>
                  <h2 className={`${styles.sheetTitle} ${styles.sheetTitleAuto}`}>{title}</h2>
                  {aside ? <span className={styles.sheetSub}>{aside}</span> : null}
                </div>
                {subtitle ? <p className={styles.sheetSub}>{subtitle}</p> : null}
              </div>
            ) : (
              <h2 className={styles.sheetTitle}>{title}</h2>
            )}
            {action}
            {hideClose ? null : (
              <button type="button" className={styles.sheetClose} aria-label="닫기" onClick={onClose}>
                <MobileIcon name="close" size={surface === 'page' ? 24 : 20} />
              </button>
            )}
          </div>
        ) : null}
        <div className={`${styles.sheetBody} ${styles.sheetGap[gap]}`}>{children}</div>
        {footer ? <div className={styles.sheetFooter}>{footer}</div> : null}
      </div>
    </div>,
    document.body,
  )
}

export function MobileButton({
  tone = 'primary',
  disabled,
  onClick,
  tour,
  children,
}: {
  tone?: 'primary' | 'gray' | 'danger'
  disabled?: boolean
  onClick: () => void
  tour?: string
  children: ReactNode
}) {
  return (
    <button type="button" className={styles.button({ tone })} disabled={disabled} onClick={onClick} data-tour={tour}>
      {children}
    </button>
  )
}

export function MobileActions({ children }: { children: ReactNode }) {
  return <div className={styles.actions}>{children}</div>
}

interface MobileDialogProps {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  description?: ReactNode
  confirmLabel: string
  /** null이면 확인 버튼 하나만 둔다. */
  cancelLabel?: string | null
  onCancel?: () => void
  tone?: 'primary' | 'danger'
  busy?: boolean
  centered?: boolean
  tour?: string
  children?: ReactNode
}

export function MobileDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  cancelLabel = '취소',
  onCancel,
  tone = 'primary',
  busy = false,
  centered = false,
  tour,
  children,
}: MobileDialogProps) {
  const panelRef = useMobileLayer(open, onClose)
  if (!open) return null

  return createPortal(
    <div
      className={styles.dialogOverlay}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        className={centered ? `${styles.dialog} ${styles.dialogCentered}` : styles.dialog}
        role="alertdialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
      >
        <div className={styles.dialogCopy}>
          <h2 className={styles.dialogTitle}>{title}</h2>
          {description ? <p className={styles.dialogText}>{description}</p> : null}
        </div>
        {children}
        <MobileActions>
          {cancelLabel == null ? null : (
            <MobileButton tone="gray" onClick={onCancel ?? onClose}>
              {cancelLabel}
            </MobileButton>
          )}
          <MobileButton tone={tone} disabled={busy} onClick={onConfirm} tour={tour}>
            {confirmLabel}
          </MobileButton>
        </MobileActions>
      </div>
    </div>,
    document.body,
  )
}

export function ProfileAvatarButton({ tone = 'plain' }: { tone?: 'plain' | 'brand' }) {
  const initial = useUserStore((s) => s.user?.name?.trim().slice(0, 1) ?? '')
  const open = useUiStore((s) => s.profileMenuOpen)
  const setOpen = useUiStore((s) => s.setProfileMenuOpen)
  return (
    <button
      type="button"
      className={styles.avatar}
      data-tone={tone}
      aria-label="프로필 메뉴"
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={() => setOpen(true)}
    >
      {initial || '나'}
    </button>
  )
}
