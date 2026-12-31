'use client'

import type { ReactNode } from 'react'
import { MobileChip } from '@/components/mobile/MobileKit'
import { LESSON_ALIMTALK_CTA_LABEL, LESSON_ALIMTALK_FRAME_FOOTER } from '@/lib/lessonAlimtalkFrame'
import type { LessonItemDetail } from '@/services/lesson'
import type { LessonStudent } from '@/types/lessonStudent'
import LessonTable from '@/app/(main)/lesson/[id]/_components/LessonTableSection/LessonTableSection'
import * as detail from '@/app/(main)/lesson/[id]/_components/MobileLessonDetail/MobileLessonDetail.css'
import * as send from '@/app/(main)/lesson/[id]/_components/MobileAlimtalk/MobileAlimtalk.css'
import { ToolsKakao, ToolsLead } from '@/app/(main)/tools/_components/MobileTools/MobileTools'
import * as tools from '@/app/(main)/tools/_components/MobileTools/MobileTools.css'
import type { TemplateItem } from '../../_types/template'
import * as styles from './MobileTemplate.css'

export type PreviewKind = 'lesson' | 'alimtalk'

export function MobilePreviewFrame({
  kind,
  onKind,
  children,
}: {
  kind: PreviewKind
  onKind: (kind: PreviewKind) => void
  children: ReactNode
}) {
  return (
    <div className={kind === 'alimtalk' ? tools.fill : tools.stack}>
      <div className={styles.switcher} role="group" aria-label="미리보기 종류">
        <MobileChip large on={kind === 'lesson'} onClick={() => onKind('lesson')}>
          수업 입력
        </MobileChip>
        <MobileChip large on={kind === 'alimtalk'} onClick={() => onKind('alimtalk')}>
          알림톡
        </MobileChip>
      </div>
      <ToolsLead>
        {kind === 'lesson'
          ? '템플릿 예시 모습이에요. 템플릿 적용 후 항목 추가도 가능해요.'
          : '알림톡 예시예요. 항목을 바꾸면 ■ 부분이 바뀌어요.'}
      </ToolsLead>
      {children}
    </div>
  )
}

export function MobileLessonPreview({
  common,
  items,
  students,
  extras,
  onStudents,
  onTogglePartial,
  onAddExtra,
  onRemoveExtra,
}: {
  common: TemplateItem[]
  items: LessonItemDetail[]
  students: LessonStudent[]
  extras: Array<{ id: number; label: string }>
  onStudents: (students: LessonStudent[]) => void
  onTogglePartial: (item: LessonItemDetail, partial: boolean) => void
  onAddExtra: (label: string) => void
  onRemoveExtra: (id: number, label: string) => void
}) {
  return (
    <div className={styles.lesson}>
      {common.length > 0 ? (
        <section className={detail.section} data-tight="true">
          <h2 className={detail.heading}>공통 내용</h2>
          <div className={detail.commonList}>
            {common.map((item) => (
              <div key={item.id} className={detail.commonCard}>
                <div className={detail.commonTop}>
                  <span className={detail.commonLabel}>{item.label}</span>
                </div>
                <span className={styles.placeholder}>내용을 입력해주세요</span>
              </div>
            ))}
          </div>
        </section>
      ) : null}
      <LessonTable
        mobile
        preview
        students={students}
        templateItems={items}
        extraAttendanceOptions={extras}
        onChange={onStudents}
        onTogglePartial={onTogglePartial}
        onAddAttendanceOption={onAddExtra}
        onRemoveAttendanceOption={onRemoveExtra}
      />
    </div>
  )
}

export function MobileMessagePreview({
  header,
  intro,
  lines,
  outro,
}: {
  header: string
  intro: string
  lines: Array<{ id: string; label: string; value: string }>
  outro: string
}) {
  return (
    <ToolsKakao fill tour="template-preview">
      <p className={send.bubbleText}>{header}</p>
      {intro ? <p className={send.bubbleText}>{intro}</p> : null}
      {lines.length > 0 ? (
        <div className={`${send.bubbleText} ${styles.lines}`}>
          {lines.map((line) => (
            <span key={line.id} className={tools.filled}>
              {`■ ${line.label}: `}
              {line.value ? <strong>{line.value}</strong> : null}
            </span>
          ))}
        </div>
      ) : null}
      {outro ? <p className={send.bubbleText}>{outro}</p> : null}
      <p className={send.bubbleText}>{LESSON_ALIMTALK_FRAME_FOOTER}</p>
      <div className={send.cta}>{LESSON_ALIMTALK_CTA_LABEL}</div>
    </ToolsKakao>
  )
}
