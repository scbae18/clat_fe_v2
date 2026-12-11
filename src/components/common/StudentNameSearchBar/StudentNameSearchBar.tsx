'use client'

import SearchIcon from '@/assets/icons/icon-search.svg'
import CloseIcon from '@/assets/icons/icon-close.svg'
import Chip from '@/components/common/Chip'
import Dropdown from '@/components/common/Dropdown'
import { ReactNode } from 'react'
import {
  toolbarStyle,
  leadingClusterStyle,
  searchBarStyle,
  searchIconSlotStyle,
  searchInputStyle,
  searchClearButtonStyle,
  countClusterStyle,
  endClusterStyle,
  countActionButtonRecipe,
  manageLinkStyle,
  selectionActionsStyle,
  selectionQuietStyle,
  selectionDangerStyle,
} from './StudentNameSearchBar.css'

export interface StudentSortOption {
  value: string
  label: string
}

interface StudentNameSearchBarProps {
  value: string
  onChange: (value: string) => void
  totalCount: number
  filteredCount: number
  selectionMode?: boolean
  selectedCount?: number
  onStartSelection?: () => void
  onCancelSelection?: () => void
  onSelectAll?: () => void
  onConfirmDelete?: () => void
  onAddStudent?: () => void
  addButtonSize?: 'default' | 'itemAdd'
  sortValue?: string
  sortOptions?: StudentSortOption[]
  onSortChange?: (value: string) => void
  trailing?: ReactNode
}

export default function StudentNameSearchBar({
  value,
  onChange,
  totalCount,
  filteredCount,
  selectionMode = false,
  selectedCount = 0,
  onStartSelection,
  onCancelSelection,
  onSelectAll,
  onConfirmDelete,
  onAddStudent,
  addButtonSize = 'default',
  sortValue,
  sortOptions,
  onSortChange,
  trailing,
}: StudentNameSearchBarProps) {
  const trimmed = value.trim()
  const countLabel =
    trimmed.length > 0
      ? `${filteredCount}명 / 전체 ${totalCount}명`
      : `전체 ${totalCount}명`

  const showSort = Boolean(onSortChange && sortOptions && sortOptions.length > 0)

  return (
    <div className={toolbarStyle}>
      <div className={leadingClusterStyle}>
        {showSort && sortOptions && sortValue ? (
          <Dropdown
            ariaLabel="정렬"
            appearance="toggle"
            options={sortOptions}
            value={sortValue}
            onChange={(next) => onSortChange?.(next)}
          />
        ) : null}
        <label className={searchBarStyle}>
          <input
            type="search"
            className={searchInputStyle}
            placeholder="학생 이름 검색"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-label="학생 이름 검색"
          />
          {value.length > 0 ? (
            <button
              type="button"
              className={searchClearButtonStyle}
              onClick={() => onChange('')}
              aria-label="검색어 지우기"
            >
              <CloseIcon width={16} height={16} />
            </button>
          ) : null}
          <span className={searchIconSlotStyle}>
            <SearchIcon width={12} height={12} aria-hidden />
          </span>
        </label>
      </div>
      <div className={trailing ? endClusterStyle : countClusterStyle}>
      <div className={countClusterStyle}>
        <Chip variant={trimmed.length > 0 ? 'active' : 'default'} label={countLabel} />
        {!selectionMode && onAddStudent ? (
          <button
            type="button"
            className={countActionButtonRecipe({ size: addButtonSize })}
            onClick={onAddStudent}
          >
            + 학생 추가
          </button>
        ) : null}
        {!selectionMode ? (
          onStartSelection && totalCount > 0 ? (
            <button type="button" className={manageLinkStyle} onClick={onStartSelection}>
              학생 편집
            </button>
          ) : null
        ) : (
          <div className={selectionActionsStyle}>
            {onCancelSelection ? (
              <button type="button" className={selectionQuietStyle} onClick={onCancelSelection}>
                취소
              </button>
            ) : null}
            {onSelectAll ? (
              <button
                type="button"
                className={selectionQuietStyle}
                onClick={onSelectAll}
                disabled={filteredCount === 0}
              >
                전체 선택
              </button>
            ) : null}
            {onConfirmDelete ? (
              <button
                type="button"
                className={selectionDangerStyle}
                onClick={onConfirmDelete}
                disabled={selectedCount === 0}
              >
                삭제({selectedCount})
              </button>
            ) : null}
          </div>
        )}
      </div>
        {trailing}
      </div>
    </div>
  )
}
