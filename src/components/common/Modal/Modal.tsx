'use client'

import { ReactNode, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { overlayStyle, modalRecipe, modalBodyStyle, overflowVisibleStyle } from './Modal.css'
import { useRegisterModal } from './useRegisterModal'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  size?: 'sm' | 'md' | 'lg' | 'form' | 'narrow' | 'panel' | 'confirm' | 'day' | 'plans'
  children: ReactNode
  tour?: string
  allowOverflow?: boolean
}

export default function Modal({ isOpen, onClose, size = 'md', children, tour, allowOverflow = false }: ModalProps) {
  const [mounted, setMounted] = useState(false)
  useRegisterModal(isOpen)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!isOpen || !mounted) return null

  return createPortal(
    <div className={overlayStyle} onClick={onClose} role="presentation">
      <div
        className={[modalRecipe({ size }), allowOverflow ? overflowVisibleStyle : ''].filter(Boolean).join(' ')}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        data-tour={tour}
      >
        <div className={[modalBodyStyle, allowOverflow ? overflowVisibleStyle : ''].filter(Boolean).join(' ')}>{children}</div>
      </div>
    </div>,
    document.body,
  )
}
