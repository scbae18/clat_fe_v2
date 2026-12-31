'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { arrayMove } from '@dnd-kit/sortable'
import { MobileIcon } from '@/components/mobile/MobileUi'
import {
  MobileBadge,
  MobileChip,
  MobileIconButton,
  MobilePillButton,
  MobileSmallButton,
} from '@/components/mobile/MobileKit'
import type useTemplateEditor from '@/hooks/useTemplateEditor'
import { reportTutorialAction } from '@/features/tutorial/tutorialEvents'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import { MobileAddItemSheet } from '@/app/(main)/lesson/[id]/_components/MobileLessonDetail/MobileLessonSheets'
import {
  ToolsPanel,
  ToolsScreen,
  ToolsSortItem,
  ToolsSortable,
  ToolsTabs,
  ToolsToggle,
  useTourAnchor,
} from '@/app/(main)/tools/_components/MobileTools/MobileTools'
import * as tools from '@/app/(main)/tools/_components/MobileTools/MobileTools.css'
import type { TemplateItem } from '../../_types/template'
import TemplatePreview from '../TemplatePreview/TemplatePreview'
import type { PreviewKind } from './MobileTemplatePreview'
import * as styles from './MobileTemplate.css'

type Tab = 'items' | 'message' | 'preview'

const TABS: Array<{ id: Tab; label: string }> = [
  { id: 'items', label: '항목' },
  { id: 'message', label: '문자 설정' },
  { id: 'preview', label: '미리보기' },
]

const TYPE_LABEL: Partial<Record<TemplateItem['itemType'], string>> = {
  number: '점수형',
  text: '텍스트형',
  choice: '선택형',
  completion: '완료형',
}

function AddButton({ tour, onClick }: { tour?: string; onClick: () => void }) {
  return (
    <div className={styles.addRow}>
      <MobileSmallButton tone="soft" data-tour={tour} onClick={onClick}>
        <MobileIcon name="tools-plus" size={16} />
        항목 추가
      </MobileSmallButton>
    </div>
  )
}

export default function MobileTemplateEditor({
  title,
  editor,
  individualItems,
  tour: tourOn = false,
  onSave,
}: {
  title: string
  editor: ReturnType<typeof useTemplateEditor>
  individualItems: TemplateItem[]
  tour?: boolean
  onSave: () => void
}) {
  const nameId = useId()
  const nameRef = useRef<HTMLInputElement>(null)
  const tour = useTutorial()
  const anchor = useTourAnchor()
  const [tab, setTab] = useState<Tab>('items')
  const [kind, setKind] = useState<PreviewKind>('lesson')
  const [adding, setAdding] = useState(false)
  const [draft, setDraft] = useState<string | null>(null)
  const drafting = useRef(false)

  const typeTour =
    tourOn && tour.status === 'in_progress' && tour.step === 1 && (tour.anchor?.startsWith('template-type-') ?? false)

  useEffect(() => {
    if (!tourOn || !anchor?.startsWith('template-')) return
    if (anchor === 'template-preview') {
      setTab('preview')
      setKind('alimtalk')
      setAdding(false)
      return
    }
    setTab('items')
    setAdding(anchor.startsWith('template-type-'))
  }, [anchor, tour.reopenTick, tourOn])

  const commitDraft = () => {
    if (!drafting.current) return
    drafting.current = false
    const label = draft?.trim()
    setDraft(null)
    if (!label) return
    const id = editor.handleAddCommonItem()
    editor.handleUpdateCommonItem(id, label)
    if (tourOn) reportTutorialAction('common-added')
  }

  const save = () => {
    if (!editor.templateName.trim()) {
      setTab('items')
      window.setTimeout(() => nameRef.current?.focus(), 0)
    }
    onSave()
  }

  const order = editor.messageOrder.filter((id) => editor.allItemsMap.get(id)?.isActive)

  return (
    <ToolsScreen
      title={tourOn ? <span data-tour="template-intro">{title}</span> : title}
      actions={
        <MobilePillButton
          primary
          disabled={editor.isSaving}
          data-tour={tourOn ? 'template-save' : undefined}
          onClick={save}
        >
          {editor.isSaving ? '저장 중...' : '저장'}
        </MobilePillButton>
      }
    >
      <ToolsTabs label="템플릿 편집" value={tab} items={TABS} onChange={setTab} />

      {tab === 'items' ? (
        <div className={tools.stack}>
          <ToolsPanel
            title={
              <label htmlFor={nameId}>
                템플릿 이름 <span className={styles.required}>*</span>
              </label>
            }
          >
            <input
              ref={nameRef}
              id={nameId}
              className={editor.hasNameError ? `${tools.input} ${styles.invalid}` : tools.input}
              value={editor.templateName}
              placeholder="예) 정규 수업 템플릿"
              aria-required
              aria-invalid={editor.hasNameError}
              onChange={(event) => editor.handleTemplateNameChange(event.target.value)}
            />
          </ToolsPanel>

          <ToolsPanel
            title="공통 내용"
            desc="모든 학생에게 동일하게 전달할 내용이에요"
            tour={tourOn ? 'template-common' : undefined}
          >
            {editor.commonItems.length > 0 || draft != null ? (
              <div className={styles.rows}>
                {editor.commonItems.map((item) => (
                  <div key={item.id} className={tools.item}>
                    <span className={tools.itemCopy}>
                      <span className={tools.itemName}>{item.label}</span>
                    </span>
                    <MobileIconButton
                      icon="close"
                      label={`${item.label} 삭제`}
                      onClick={() => editor.handleDeleteCommonItem(item.id)}
                    />
                  </div>
                ))}
                {draft != null ? (
                  <input
                    className={tools.input}
                    value={draft}
                    autoFocus
                    placeholder="항목 이름"
                    aria-label="공통 항목 이름"
                    onChange={(event) => setDraft(event.target.value)}
                    onBlur={commitDraft}
                    onKeyDown={(event) => {
                      if (event.nativeEvent.isComposing) return
                      if (event.key === 'Enter') commitDraft()
                      else if (event.key === 'Escape') {
                        drafting.current = false
                        setDraft(null)
                      }
                    }}
                  />
                ) : null}
              </div>
            ) : null}
            <AddButton
              onClick={() => {
                drafting.current = true
                setDraft('')
              }}
            />
          </ToolsPanel>

          <ToolsPanel
            title="개별 내용"
            desc="학생마다 다르게 전달할 내용이에요"
            tour={tourOn ? 'template-individual' : undefined}
          >
            <div className={styles.rows}>
              {individualItems.map((item) =>
                item.locked ? (
                  <div key={item.id} className={tools.item} data-fixed="true">
                    <span className={tools.itemCopy}>
                      <span className={tools.itemName}>출결</span>
                      <span className={tools.itemDesc}>출석 / 지각 / 결석</span>
                    </span>
                    <span className={tools.itemFixed}>항상 있어요</span>
                  </div>
                ) : (
                  <div key={item.id} className={tools.item}>
                    <span className={tools.itemCopy}>
                      <span className={tools.itemName}>{item.label}</span>
                      <span className={tools.itemDesc}>
                        {[TYPE_LABEL[item.itemType], item.itemType === 'choice' ? item.choices?.join(', ') : '']
                          .filter(Boolean)
                          .join(' · ')}
                      </span>
                    </span>
                    <MobileIconButton
                      icon="close"
                      label={`${item.label} 삭제`}
                      onClick={() => editor.handleDeleteIndividualItem(item.id)}
                    />
                  </div>
                ),
              )}
            </div>
            <AddButton tour={tourOn ? 'template-individual-add' : undefined} onClick={() => setAdding(true)} />
          </ToolsPanel>
        </div>
      ) : null}

      {tab === 'message' ? (
        <ToolsPanel title="문자 설정" desc="알림톡에 넣을 항목을 켜고, 끌어서 순서를 바꾸세요">
          <ToolsSortable
            ids={order}
            onDragEnd={({ active, over }) => {
              if (!over || active.id === over.id) return
              editor.handleMessageReorder(
                arrayMove(
                  editor.messageOrder,
                  editor.messageOrder.indexOf(String(active.id)),
                  editor.messageOrder.indexOf(String(over.id)),
                ),
              )
            }}
          >
            {order.map((id) => {
              const item = editor.allItemsMap.get(id)
              if (!item) return null
              const label = item.label.replace(' *', '')
              const locked = item.itemType === 'attendance' || item.locked === true
              return (
                <ToolsSortItem key={id} id={id} name={label} className={styles.order}>
                  {(grip) => (
                    <>
                      <div className={styles.orderTop}>
                        <MobileBadge tone={item.category === 'common' ? 'brand' : undefined}>
                          {item.category === 'common' ? '공통' : '개별'}
                        </MobileBadge>
                        <span className={styles.orderName} data-off={!item.isInMessage}>
                          {label}
                        </span>
                        <span className={locked ? styles.locked : undefined}>
                          <ToolsToggle
                            on={item.isInMessage}
                            label={`${label} 알림톡에 넣기`}
                            disabled={locked}
                            onChange={() => editor.handleMessagePreviewToggle(id)}
                          />
                        </span>
                        {grip}
                      </div>
                      <div className={styles.audience}>
                        <MobileChip
                          on={item.sendToParent}
                          disabled={locked || !item.isInMessage}
                          aria-label={`${label} 학부모에게 전송`}
                          onClick={() => editor.handleRecipientToggle(id, 'parent')}
                        >
                          학부모
                        </MobileChip>
                        <MobileChip
                          on={item.sendToStudent}
                          disabled={locked || !item.isInMessage}
                          aria-label={`${label} 학생에게 전송`}
                          onClick={() => editor.handleRecipientToggle(id, 'student')}
                        >
                          학생
                        </MobileChip>
                      </div>
                    </>
                  )}
                </ToolsSortItem>
              )
            })}
          </ToolsSortable>
        </ToolsPanel>
      ) : null}

      {tab === 'preview' ? (
        <TemplatePreview
          commonItems={editor.commonItems}
          individualItems={individualItems}
          messageOrder={editor.messageOrder}
          allItemsMap={editor.allItemsMap}
          mobile={{ kind, onKind: setKind }}
        />
      ) : null}

      {adding ? (
        <MobileAddItemSheet
          tour={tourOn}
          onClose={() => {
            if (!typeTour) setAdding(false)
          }}
          onAddItem={(label, type, choices) => {
            if (typeTour) return
            editor.handleAddIndividualItem(label, type, choices)
            if (tourOn) reportTutorialAction('individual-added')
          }}
        />
      ) : null}
    </ToolsScreen>
  )
}
