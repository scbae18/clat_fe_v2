'use client'

import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useReducedMotion } from 'framer-motion'
import { useToastStore } from '@/stores/toastStore'
import AddCard from '@/components/common/AddCard'
import TemplateCard from './_components/TemplateCard/TemplateCard'
import ConfirmModal from '@/components/mobile/ResponsiveConfirmModal'
import { useIsPhone } from '@/hooks/useIsPhone'
import MobileTemplateList from './_components/MobileTemplate/MobileTemplateList'
import PlusCircleIcon from '@/assets/icons/icon-plus-circle.svg'
import { cardExitStyle, cardSlotStyle, gridStyle } from './template.css'
import { templateService, type Template } from '@/services/template'
import { objectParticle } from '@/lib/objectParticle'
import { LessonToolsHeader } from '@/app/(main)/tools/_components/LessonToolsHeader'

const EXIT_MS = 180
const FILL_MS = 220

type DeleteTarget = {
  id: number
  title: string
  classCount: number
}

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export default function TemplatePage() {
  const router = useRouter()
  const isPhone = useIsPhone()
  const addToast = useToastStore((s) => s.addToast)
  const reduceMotion = useReducedMotion()
  const gridRef = useRef<HTMLDivElement>(null)
  const flipFromRef = useRef<Map<string, DOMRect> | null>(null)
  const deletingRef = useRef(false)
  const [templates, setTemplates] = useState<Template[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null)
  const [exitingId, setExitingId] = useState<number | null>(null)

  const fetchTemplates = async () => {
    try {
      const data = await templateService.getTemplates()
      setTemplates(data)
    } catch (err) {
      console.error('템플릿 목록 조회 실패', err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchTemplates()
  }, [])

  const captureFlipRects = () => {
    const grid = gridRef.current
    const rects = new Map<string, DOMRect>()
    if (!grid) return rects
    grid.querySelectorAll<HTMLElement>('[data-flip-id]').forEach((node) => {
      const id = node.dataset.flipId
      if (id) rects.set(id, node.getBoundingClientRect())
    })
    return rects
  }

  useLayoutEffect(() => {
    const from = flipFromRef.current
    const grid = gridRef.current
    if (!from || !grid || reduceMotion) {
      flipFromRef.current = null
      return
    }
    flipFromRef.current = null
    grid.querySelectorAll<HTMLElement>('[data-flip-id]').forEach((node) => {
      const id = node.dataset.flipId
      if (!id) return
      const prev = from.get(id)
      if (!prev) return
      const next = node.getBoundingClientRect()
      const dx = prev.left - next.left
      const dy = prev.top - next.top
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return
      node.animate(
        [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'translate(0px, 0px)' }],
        { duration: FILL_MS, easing: 'ease-out' },
      )
    })
  }, [templates, reduceMotion])

  const handleDelete = async () => {
    if (!deleteTarget || deletingRef.current) return
    const id = deleteTarget.id
    deletingRef.current = true
    try {
      await templateService.deleteTemplate(id)
      setDeleteTarget(null)
      if (!reduceMotion) {
        setExitingId(id)
        await wait(EXIT_MS)
      }
      flipFromRef.current = captureFlipRects()
      setTemplates((prev) => prev.filter((template) => template.id !== id))
      setExitingId(null)
      addToast({ variant: 'success', message: '템플릿이 삭제되었어요.' })
    } catch (err) {
      console.error('템플릿 삭제 실패', err)
      addToast({ variant: 'error', message: '템플릿 삭제에 실패했어요.' })
    } finally {
      deletingRef.current = false
      setDeleteTarget(null)
      setExitingId(null)
    }
  }

  const deleteModal = (
          <ConfirmModal
            isOpen={!!deleteTarget}
            onClose={() => setDeleteTarget(null)}
            onConfirm={handleDelete}
            title={`‘${deleteTarget?.title ?? ''}’${objectParticle(deleteTarget?.title ?? '')} 삭제할까요?`}
            descriptions={
              (deleteTarget?.classCount ?? 0) > 0
                ? [
                    `사용 중인 반이 ${deleteTarget?.classCount ?? 0}개 있어요.`,
                    '삭제 후에는 복구할 수 없어요.',
                  ]
                : ['삭제 후에는 복구할 수 없어요.']
            }
            confirmLabel="삭제"
            confirmVariant="danger"
          />
  )

  if (isPhone == null) return null
  if (isPhone) {
    return (
      <>
        <MobileTemplateList
          templates={templates}
          loading={isLoading}
          onDelete={(template) =>
            setDeleteTarget({ id: template.id, title: template.name, classCount: template.class_count })
          }
        />
        {deleteModal}
      </>
    )
  }

  return (
    <>
      <LessonToolsHeader />
      {isLoading ? null : (
        <>
          <div className={gridStyle} ref={gridRef}>
            {templates.map((template) => (
              <div
                key={template.id}
                className={`${cardSlotStyle}${exitingId === template.id ? ` ${cardExitStyle}` : ''}`}
                data-flip-id={String(template.id)}
              >
                <TemplateCard
                  id={template.id}
                  title={template.name}
                  classCount={template.class_count}
                  classList={template.class_list.map((c) => c.name)}
                  onDelete={(id) =>
                    setDeleteTarget({ id, title: template.name, classCount: template.class_count })
                  }
                />
              </div>
            ))}
            <div className={cardSlotStyle} data-flip-id="add">
              <AddCard
                icon={<PlusCircleIcon width={36} height={36} />}
                label="템플릿 추가"
                onClick={() => router.push('/template/new')}
              />
            </div>
          </div>
          {deleteModal}
        </>
      )}
    </>
  )
}
