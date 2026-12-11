import Text from '@/components/common/Text'
import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'
import { contentStyle, actionsStyle, titleStyle } from './ConfirmModal.css'

interface ConfirmModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  /** 왼쪽 버튼. 없으면 닫기와 같다. */
  onCancel?: () => void
  title: string
  descriptions?: string[]
  confirmLabel?: string
  cancelLabel?: string
  confirmVariant?: 'primary' | 'danger' | 'deleteClass' | 'endClass'
  buttonSize?: 'md' | 'form'
  confirmTour?: string
  tour?: string
  size?: 'sm' | 'confirm'
}

export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  onCancel,
  title,
  descriptions,
  confirmLabel = '확인',
  cancelLabel = '취소',
  confirmVariant = 'primary',
  buttonSize = 'md',
  confirmTour,
  tour,
  size = 'sm',
}: ConfirmModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size={size}
      tour={tour}
      footer={
        <div className={actionsStyle}>
          <Button variant="ghost" size={buttonSize} fullWidth onClick={onCancel ?? onClose}>
            {cancelLabel}
          </Button>
          <Button variant={confirmVariant} size={buttonSize} fullWidth onClick={onConfirm} data-tour={confirmTour}>
            {confirmLabel}
          </Button>
        </div>
      }
    >
      <div className={contentStyle}>
        <Text variant="headingMd" as="h2" className={titleStyle}>
          {title}
        </Text>
        {descriptions &&
          descriptions.map((desc, i) => (
            <Text key={i} variant="bodyLg" color="gray500">
              {desc}
            </Text>
          ))}
      </div>
    </Modal>
  )
}
