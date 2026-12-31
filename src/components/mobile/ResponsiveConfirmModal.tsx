'use client'

import type { ComponentProps } from 'react'
import ConfirmModal from '@/components/common/ConfirmModal'
import { useIsPhone } from '@/hooks/useIsPhone'
import { MobileDialog } from './MobileUi'

/** 모바일에서는 모바일 확인 창, 그 외에는 기존 ConfirmModal. */
export default function ResponsiveConfirmModal(props: ComponentProps<typeof ConfirmModal>) {
  const isPhone = useIsPhone()
  if (!isPhone) return <ConfirmModal {...props} />
  return (
    <MobileDialog
      open={props.isOpen}
      centered
      onClose={props.onClose}
      onCancel={props.onCancel}
      onConfirm={props.onConfirm}
      title={props.title}
      description={props.descriptions?.join('\n')}
      confirmLabel={props.confirmLabel ?? '확인'}
      cancelLabel={props.cancelLabel ?? '취소'}
      tone={props.confirmVariant && props.confirmVariant !== 'primary' ? 'danger' : 'primary'}
      tour={props.confirmTour ?? props.tour}
    />
  )
}
