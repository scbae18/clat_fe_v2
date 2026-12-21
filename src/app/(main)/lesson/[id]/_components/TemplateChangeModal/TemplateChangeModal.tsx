'use client'

import Text from '@/components/common/Text'
import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'
import type { LessonTemplateChange } from '@/services/lesson'
import { actionsStyle, contentStyle, titleStyle } from './TemplateChangeModal.css'

interface TemplateChangeModalProps {
  isOpen: boolean
  change: LessonTemplateChange | undefined
  busy?: boolean
  onKeep: () => void
  onSwitch: () => void
}

function names(items: Array<{ name: string }> | undefined): string {
  return (items ?? [])
    .map((item) => item.name.trim())
    .filter((name) => name !== '')
    .join(', ')
}

export default function TemplateChangeModal({
  isOpen,
  change,
  busy = false,
  onKeep,
  onSwitch,
}: TemplateChangeModalProps) {
  const removed = names(change?.removed)
  const added = names(change?.added)

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {}}
      size="sm"
      footer={
        <div className={actionsStyle}>
          <Button variant="ghost" size="md" fullWidth onClick={onKeep} disabled={busy}>
            그대로 사용하기
          </Button>
          <Button variant="primary" size="md" fullWidth onClick={onSwitch} disabled={busy}>
            전환하기
          </Button>
        </div>
      }
    >
      <div className={contentStyle}>
        <Text variant="headingMd" as="h2" className={titleStyle}>
          템플릿이 변경됐어요
        </Text>
        <Text variant="bodyLg" color="gray500">
          전환하면 없어진 항목에 입력한 내용은 지워져요.
        </Text>
        {removed ? (
          <Text variant="bodyLg" color="gray500">
            없어지는 항목: {removed}
          </Text>
        ) : null}
        {added ? (
          <Text variant="bodyLg" color="gray500">
            새로 생기는 항목: {added}
          </Text>
        ) : null}
      </div>
    </Modal>
  )
}
