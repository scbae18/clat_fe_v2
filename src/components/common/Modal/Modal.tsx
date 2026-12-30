'use client'

import { ReactNode, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { overlayDimStyle, overlayStyle, modalRecipe, modalBodyStyle, modalFooterStyle } from './Modal.css'
import { useRegisterModal } from './useRegisterModal'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  size?: 'sm' | 'md' | 'lg' | 'form' | 'narrow' | 'panel' | 'confirm' | 'day' | 'plans' | 'prompt' | 'schedule' | 'leave' | 'promo'
  children: ReactNode
  /** Stays visible when the body scrolls on a short viewport. */
  footer?: ReactNode
  tour?: string
  overlay?: 'default' | 'dim'
  dialogClassName?: string
}

export default function Modal({
  isOpen,
  onClose,
  size = 'md',
  children,
  footer,
  tour,
  overlay = 'default',
  dialogClassName,
}: ModalProps) {
  const [mounted, setMounted] = useState(false)
  useRegisterModal(isOpen)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!isOpen || !mounted) return null

  return createPortal(
    <div
      className={`${overlayStyle}${overlay === 'dim' ? ` ${overlayDimStyle}` : ''}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      role="presentation"
    >
      <div
        className={`${modalRecipe({ size })}${dialogClassName ? ` ${dialogClassName}` : ''}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        data-tour={tour}
      >
        <div className={modalBodyStyle}>{children}</div>
        {footer ? <div className={modalFooterStyle}>{footer}</div> : null}
      </div>
    </div>,
    document.body,
  )
}
