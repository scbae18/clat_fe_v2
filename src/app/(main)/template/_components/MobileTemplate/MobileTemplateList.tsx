'use client'

import { useState } from 'react'
import { MobileIcon } from '@/components/mobile/MobileUi'
import { MobileMenuSheet } from '@/components/mobile/MobileKit'
import { compareClassName } from '@/lib/compareClassName'
import type { Template } from '@/services/template'
import { ToolsScreen, useOpenFromList } from '@/app/(main)/tools/_components/MobileTools/MobileTools'
import * as styles from './MobileTemplate.css'

export default function MobileTemplateList({
  templates,
  loading,
  onDelete,
}: {
  templates: Template[]
  loading: boolean
  onDelete: (template: Template) => void
}) {
  const open = useOpenFromList()
  const [menu, setMenu] = useState<Template | null>(null)

  return (
    <ToolsScreen title="수업 템플릿" home>
      {loading ? null : (
        <div className={styles.list}>
          {templates.map((template) => {
            const classes = (template.class_list ?? []).map((cls) => cls.name).sort(compareClassName)
            return (
              <article key={template.id} className={styles.card}>
                <div className={styles.cardTop}>
                  <button type="button" className={styles.cardName} onClick={() => open(`/template/${template.id}/edit`)}>
                    {template.name}
                  </button>
                  <button
                    type="button"
                    className={styles.more}
                    aria-label={`${template.name} 메뉴`}
                    aria-haspopup="dialog"
                    onClick={() => setMenu(template)}
                  >
                    <MobileIcon name="more" size={16} />
                  </button>
                </div>
                <div className={styles.cardBody}>
                  <p className={styles.usage}>
                    사용 중인 반 <strong className={styles.usageCount}>{template.class_count}개</strong>
                  </p>
                  {classes.length > 0 ? (
                    <ul className={styles.classes}>
                      {classes.map((name, index) => (
                        <li key={`${name}-${index}`}>{name}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            )
          })}
          <button type="button" className={styles.addCard} onClick={() => open('/template/new')}>
            <MobileIcon name="plus-circle" size={36} />
            템플릿 추가
          </button>
        </div>
      )}
      <MobileMenuSheet
        open={menu != null}
        title={menu?.name ?? ''}
        onClose={() => setMenu(null)}
        items={
          menu
            ? [
                { label: '템플릿 수정', onSelect: () => open(`/template/${menu.id}/edit`) },
                { label: '삭제', danger: true, onSelect: () => onDelete(menu) },
              ]
            : []
        }
      />
    </ToolsScreen>
  )
}
