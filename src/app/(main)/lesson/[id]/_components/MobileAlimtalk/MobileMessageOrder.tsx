'use client'

import { useLayoutEffect, useRef } from 'react'
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
  type Modifier,
} from '@dnd-kit/core'
import { SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { TemplateItem } from '@/app/(main)/template/_types/template'
import { MobileActions, MobileButton, MobileIcon, MobileSheet } from '@/components/mobile/MobileUi'
import { MobileBadge, MobileCheck, MobileChip } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import * as styles from './MobileAlimtalk.css'

const verticalOnly: Modifier = ({ transform }) => ({ ...transform, x: 0 })

export default function MobileMessageOrder({
  open,
  order,
  items,
  saving,
  onUpdate,
  onReorder,
  onSave,
  onClose,
}: {
  open: boolean
  order: string[]
  items: Map<string, TemplateItem>
  saving: boolean
  onUpdate: (id: string, patch: Partial<TemplateItem>) => void
  onReorder: (order: string[]) => void
  onSave: () => void
  onClose: () => void
}) {
  const active = order.filter((id) => items.get(id)?.isActive)
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )
  const close = () => {
    if (!saving) onClose()
  }
  const onDragEnd = ({ active: dragged, over }: DragEndEvent) => {
    if (!over || dragged.id === over.id) return
    onReorder(arrayMove(order, order.indexOf(String(dragged.id)), order.indexOf(String(over.id))))
  }

  return (
    <MobileSheet
      open={open}
      onClose={close}
      label="문자 설정"
      title="문자 설정"
      subtitle="알림톡에 넣을 항목을 고르고, 끌어서 순서를 바꿔 주세요."
      gap="md"
      footer={
        <MobileActions>
          <MobileButton tone="gray" disabled={saving} onClick={close}>
            취소
          </MobileButton>
          <MobileButton disabled={saving} onClick={onSave}>
            {saving ? '저장 중…' : '저장'}
          </MobileButton>
        </MobileActions>
      }
    >
      <div>
        {active.length === 0 ? <p className={kit.empty}>문자에 넣을 항목이 없어요.</p> : null}
        <DndContext sensors={sensors} collisionDetection={closestCenter} modifiers={[verticalOnly]} onDragEnd={onDragEnd}>
          <SortableContext items={active} strategy={verticalListSortingStrategy}>
            {active.map((id) => {
              const item = items.get(id)
              if (!item) return null
              return <OrderRow key={id} id={id} item={item} onUpdate={onUpdate} />
            })}
          </SortableContext>
        </DndContext>
      </div>
    </MobileSheet>
  )
}

function OrderRow({
  id,
  item,
  onUpdate,
}: {
  id: string
  item: TemplateItem
  onUpdate: (id: string, patch: Partial<TemplateItem>) => void
}) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id })
  const nodeRef = useRef<HTMLDivElement | null>(null)
  const moved = CSS.Translate.toString(transform) ?? ''
  const label = item.label.replace(' *', '')

  useLayoutEffect(() => {
    const node = nodeRef.current
    if (!node) return
    node.style.transform = moved
    node.style.transition = transition ?? ''
  }, [moved, transition])

  return (
    <div
      ref={(node) => {
        nodeRef.current = node
        setNodeRef(node)
      }}
      className={styles.orderRow}
      data-dragging={isDragging}
    >
      <div className={styles.orderTop}>
        <button
          type="button"
          role="checkbox"
          aria-checked={item.isInMessage}
          className={styles.orderToggle}
          onClick={() => onUpdate(id, { isInMessage: !item.isInMessage })}
        >
          <MobileCheck on={item.isInMessage} />
          <MobileBadge tone={item.category === 'common' ? 'brand' : undefined}>
            {item.category === 'common' ? '공통' : '개별'}
          </MobileBadge>
          <span className={styles.grow}>{label}</span>
        </button>
        <button
          ref={setActivatorNodeRef}
          type="button"
          className={styles.orderGrip}
          aria-label={`${label} 순서 바꾸기`}
          {...attributes}
          {...listeners}
        >
          <MobileIcon name="grip" size={16} />
        </button>
      </div>
      <div className={styles.orderBottom}>
        <MobileChip
          on={item.sendToParent}
          disabled={!item.isInMessage}
          aria-label={`${label} 학부모에게 전송`}
          onClick={() => onUpdate(id, { sendToParent: !item.sendToParent })}
        >
          학부모
        </MobileChip>
        <MobileChip
          on={item.sendToStudent}
          disabled={!item.isInMessage}
          aria-label={`${label} 학생에게 전송`}
          onClick={() => onUpdate(id, { sendToStudent: !item.sendToStudent })}
        >
          학생
        </MobileChip>
      </div>
    </div>
  )
}
