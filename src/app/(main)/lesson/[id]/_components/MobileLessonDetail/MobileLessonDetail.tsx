'use client'

import type { ReactNode } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useRequestLeave } from '@/components/common/UnsavedChangesGuard'
import { MobileIcon } from '@/components/mobile/MobileUi'
import { MobileAppBar, MobilePillButton, MobileProgress, MobileSmallButton } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import { invalidateLessonLists } from '@/lib/queryKeys'
import LessonSaveButton from '../LessonSaveButton/LessonSaveButton'
import * as styles from './MobileLessonDetail.css'

interface Props {
  title: string
  backHref: string
  saveStatus: string | null
  templateName: string
  onTemplate: () => void
  attendance: { label: string; clock: boolean; onClick: () => void } | null
  inputCount: number
  total: number
  hasUnsavedChanges: boolean
  onSave: () => Promise<boolean>
  onSend: () => void
  children: ReactNode
}

export default function MobileLessonDetail(props: Props) {
  const requestLeave = useRequestLeave()
  const queryClient = useQueryClient()
  return (
    <div className={kit.page}>
      <MobileAppBar
        title={props.title}
        onBack={() => {
          invalidateLessonLists(queryClient)
          requestLeave(props.backHref)
        }}
      >
        {props.saveStatus ? (
          <span className={styles.saveStatus} role="status">
            {props.saveStatus}
          </span>
        ) : null}
      </MobileAppBar>
      <div className={styles.body}>
        <div className={styles.toolbar}>
          <button
            type="button"
            className={styles.select}
            aria-haspopup="dialog"
            aria-label={`템플릿 변경, 현재 ${props.templateName}`}
            onClick={props.onTemplate}
          >
            <span className={styles.selectText}>{props.templateName}</span>
            <MobileIcon name="chevron-down" size={16} />
          </button>
          {props.attendance ? (
            <MobileSmallButton tone="soft" onClick={props.attendance.onClick} data-tour="attendance-open">
              {props.attendance.clock ? <MobileIcon name="clock" size={16} /> : null}
              {props.attendance.clock ? '출결 시작' : props.attendance.label}
            </MobileSmallButton>
          ) : null}
        </div>
        {props.children}
      </div>
      <div className={styles.footer}>
        <div className={styles.footerProgress}>
          <span className={styles.footerLabel}>진행도</span>
          <MobileProgress large percent={props.total ? (props.inputCount / props.total) * 100 : 0} />
          <span className={styles.footerCount}>
            {props.inputCount} / {props.total}명 입력
          </span>
        </div>
        <div className={kit.glassPanel}>
          <LessonSaveButton mobile hasUnsavedChanges={props.hasUnsavedChanges} onSave={props.onSave} />
          <MobilePillButton primary onClick={props.onSend} data-tour="alimtalk-open">
            알림톡 보내기
          </MobilePillButton>
        </div>
      </div>
    </div>
  )
}

export function MobileMissingTemplate({
  title,
  onBack,
  onSelect,
}: {
  title: string
  onBack: () => void
  onSelect: () => void
}) {
  return (
    <div className={kit.page}>
      <MobileAppBar title={title} onBack={onBack} />
      <div className={styles.missing}>
        <h2 className={styles.heading}>템플릿이 삭제됐어요</h2>
        <p className={styles.hint}>다른 템플릿을 선택해주세요</p>
        <MobileSmallButton onClick={onSelect}>템플릿 선택</MobileSmallButton>
      </div>
    </div>
  )
}
