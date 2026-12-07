'use client'

import { useEffect, useState } from 'react'
import type { IncompleteItem } from '@/types/student'
import { incompleteItemKey } from '@/lib/incompleteItem'
import { formatLessonDateKo } from '@/lib/formatLessonDate'
import * as styles from '../studentDashboard.css'
import { MSG } from '../_lib/studentDashboardShared'

type StudentIncompleteListProps = {
  items: IncompleteItem[]
  submitting?: boolean
  bulkModeReset?: number
  onSelect: (item: IncompleteItem) => void
  onBulkComplete: (items: IncompleteItem[]) => void
}

export function StudentIncompleteList({
  items,
  submitting = false,
  bulkModeReset = 0,
  onSelect,
  onBulkComplete,
}: StudentIncompleteListProps) {
  const [selectionMode, setSelectionMode] = useState(false)
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])

  useEffect(() => {
    const live = new Set(items.map(incompleteItemKey))
    setSelectedKeys((prev) => prev.filter((key) => live.has(key)))
  }, [items])

  useEffect(() => {
    if (bulkModeReset === 0) return
    setSelectionMode(false)
    setSelectedKeys([])
  }, [bulkModeReset])

  const selectedItems = items.filter((item) => selectedKeys.includes(incompleteItemKey(item)))

  const toggle = (key: string) => {
    setSelectedKeys((prev) =>
      prev.includes(key) ? prev.filter((itemKey) => itemKey !== key) : [...prev, key],
    )
  }

  const exitMode = () => {
    setSelectionMode(false)
    setSelectedKeys([])
  }

  const toggleAll = () => {
    if (selectedItems.length === items.length) {
      setSelectedKeys([])
      return
    }
    setSelectedKeys(items.map(incompleteItemKey))
  }

  return (
    <section className={styles.incompleteCard} data-tour="student-incomplete">
      <div className={styles.incompleteHeader}>
        <h2 className={styles.incompleteTitle}>
          <span>{MSG.incompleteTitle}</span>
          <span className={styles.incompleteCount}>{items.length}</span>
        </h2>
        {items.length > 0 ? (
          <div className={styles.incompleteActions}>
            {!selectionMode ? (
              <button
                type="button"
                className={styles.bulkModeButton}
                onClick={() => setSelectionMode(true)}
              >
                {MSG.bulkActionLabel}
              </button>
            ) : (
              <>
                <span className={styles.bulkHint}>
                  {selectedItems.length > 0
                    ? MSG.bulkSelected(selectedItems.length)
                    : MSG.bulkSelectHint}
                </span>
                <button type="button" className={styles.bulkModeButton} onClick={toggleAll}>
                  {MSG.bulkSelectAll}
                </button>
                <button
                  type="button"
                  className={styles.bulkModeButton}
                  onClick={exitMode}
                  disabled={submitting}
                >
                  {MSG.bulkCancel}
                </button>
                <button
                  type="button"
                  className={styles.bulkConfirmButton}
                  disabled={selectedItems.length === 0 || submitting}
                  onClick={() => onBulkComplete(selectedItems)}
                >
                  {MSG.bulkConfirm}
                </button>
              </>
            )}
          </div>
        ) : null}
      </div>
      <div className={styles.incompleteList}>
        {items.length === 0 ? (
          <p className={styles.emptyState}>{MSG.noIncomplete}</p>
        ) : (
          items.map((item) => {
            const key = incompleteItemKey(item)
            const selected = selectedKeys.includes(key)
            return (
              <div
                key={key}
                className={
                  selected
                    ? `${styles.incompleteRow} ${styles.incompleteRowSelected}`
                    : styles.incompleteRow
                }
              >
                {selectionMode ? (
                  <input
                    type="checkbox"
                    className={styles.incompleteCheck}
                    checked={selected}
                    disabled={submitting}
                    aria-label={`${item.item_name} 선택`}
                    onChange={() => toggle(key)}
                  />
                ) : null}
                <button
                  type="button"
                  className={styles.incompleteOpen}
                  onClick={() => (selectionMode ? toggle(key) : onSelect(item))}
                  disabled={submitting}
                >
                  <span className={styles.incompleteDate}>
                    {formatLessonDateKo(item.lesson_date)}
                  </span>
                  <span className={styles.incompleteName}>{item.item_name}</span>
                  <span className={styles.incompleteEnter} title={item.class_name}>
                    {item.class_name}
                  </span>
                </button>
              </div>
            )
          })
        )}
      </div>
    </section>
  )
}
