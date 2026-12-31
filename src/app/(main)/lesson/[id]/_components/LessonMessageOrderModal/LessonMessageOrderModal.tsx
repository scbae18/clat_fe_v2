'use client'

import { useEffect, useMemo, useState } from 'react'
import Text from '@/components/common/Text'
import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'
import MessageSettings from '@/app/(main)/template/_components/MessageSettings/MessageSettings'
import type { TemplateItem } from '@/app/(main)/template/_types/template'
import type { LessonItemDetail } from '@/services/lesson'
import type { LessonStudent } from '@/types/lessonStudent'
import {
  buildLessonMessageOrderState,
  messageOrderToApiItems,
} from '@/lib/lessonMessageOrder'
import { useToastStore } from '@/stores/toastStore'
import { useIsPhone } from '@/hooks/useIsPhone'
import MobileMessageOrder from '../MobileAlimtalk/MobileMessageOrder'
import {
  headerStyle,
  titleStyle,
  footerStyle,
} from './LessonMessageOrderModal.css'

interface LessonMessageOrderModalProps {
  isOpen: boolean
  onClose: () => void
  lesson: {
    class_name: string
    academy_name?: string
    lesson_date: string
    items: LessonItemDetail[]
  }
  commonValues: Record<string, string>
  students: LessonStudent[]
  onSave: (
    items: Array<{
      source: 'template' | 'adhoc'
      id: number
      include_in_message?: boolean
      send_to_parent?: boolean
      send_to_student?: boolean
    }>,
  ) => Promise<void>
}

export default function LessonMessageOrderModal({
  isOpen,
  onClose,
  lesson,
  onSave,
}: LessonMessageOrderModalProps) {
  const isPhone = useIsPhone()
  const addToast = useToastStore((s) => s.addToast)
  const initial = useMemo(
    () => buildLessonMessageOrderState(lesson.items),
    [lesson.items],
  )
  const [messageOrder, setMessageOrder] = useState<string[]>(initial.messageOrder)
  const [allItemsMap, setAllItemsMap] = useState<Map<string, TemplateItem>>(
    () => new Map(initial.allItemsMap),
  )
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const next = buildLessonMessageOrderState(lesson.items)
    setMessageOrder(next.messageOrder)
    setAllItemsMap(new Map(next.allItemsMap))
  }, [isOpen, lesson.items])

  const updateItem = (id: string, patch: Partial<TemplateItem>) => {
    setAllItemsMap((prev) => {
      const current = prev.get(id)
      if (!current) return prev
      const next = new Map(prev)
      next.set(id, { ...current, ...patch })
      return next
    })
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      await onSave(messageOrderToApiItems(messageOrder, allItemsMap))
      addToast({ variant: 'success', message: '문자 순서를 저장했어요.' })
      onClose()
    } catch {
      addToast({ variant: 'error', message: '문자 순서 저장에 실패했어요.' })
    } finally {
      setSaving(false)
    }
  }

  if (isPhone) {
    return (
      <MobileMessageOrder
        open={isOpen}
        order={messageOrder}
        items={allItemsMap}
        saving={saving}
        onUpdate={updateItem}
        onReorder={setMessageOrder}
        onSave={() => void handleSave()}
        onClose={onClose}
      />
    )
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="narrow"
      footer={
        <div className={footerStyle}>
          <Button
            variant="ghost"
            size="form"
            fullWidth
            onClick={onClose}
            disabled={saving}
          >
            취소
          </Button>
          <Button
            variant="primary"
            size="form"
            fullWidth
            onClick={() => void handleSave()}
            disabled={saving}
          >
            {saving ? '저장 중…' : '저장'}
          </Button>
        </div>
      }
    >
      <div className={headerStyle}>
        <Text variant="headingLg" as="h2" className={titleStyle}>
          문자 설정
        </Text>
        <Text variant="bodyMd" color="gray500">
          알림톡에 넣을 항목을 켜고, 끌어서 순서를 바꾸세요
        </Text>
      </div>

      <MessageSettings
        messageOrder={messageOrder}
        allItemsMap={allItemsMap}
        onToggle={(id) => {
          const item = allItemsMap.get(id)
          if (!item) return
          updateItem(id, { isInMessage: !item.isInMessage })
        }}
        onRecipientToggle={(id, channel) => {
          const item = allItemsMap.get(id)
          if (!item) return
          updateItem(
            id,
            channel === 'parent'
              ? { sendToParent: !item.sendToParent }
              : { sendToStudent: !item.sendToStudent },
          )
        }}
        onReorder={setMessageOrder}
        density="compact"
        surface="dialog"
        audienceEditable
        hideHeader
      />
    </Modal>
  )
}
