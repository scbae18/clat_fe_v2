'use client'

import { useRouter } from 'next/navigation'
import { MobileActions, MobileButton, MobileIcon } from '@/components/mobile/MobileUi'
import { MobileAppBar, MobileSmallButton, MobileTextButton } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import { useRequestLeave } from '@/components/common/UnsavedChangesGuard'
import { DayPicker, FormGroup, FormInput, FormSelect } from '@/components/student/MobileStudentForm/MobileStudentForm'
import type { Student } from '@/types/student'
import { Heading, StudentCards, dayRange } from './MobileManagementShared'
import * as styles from './MobileManagement.css'

export interface MobileClassInfo {
  name: string
  academyName: string
  dayOfWeek: number[]
  defaultTemplateId: number | null
}

export default function MobileClassDetail({
  savedName,
  info,
  templates,
  students,
  editing,
  saving,
  selectedIds,
  canSelectAll,
  onEdit,
  onCancel,
  onSave,
  onChange,
  onToggleDay,
  onToggleStudent,
  onSelectAll,
  onRemove,
  onEnroll,
  onEnd,
  onDelete,
}: {
  savedName: string
  info: MobileClassInfo
  templates: Array<{ id: number; name: string }>
  students: Student[]
  editing: boolean
  saving: boolean
  selectedIds: number[]
  canSelectAll: boolean
  onEdit: () => void
  onCancel: () => void
  onSave: () => void
  onChange: (patch: Partial<MobileClassInfo>) => void
  onToggleDay: (day: number) => void
  onToggleStudent: (id: number) => void
  onSelectAll: () => void
  onRemove: () => void
  onEnroll: () => void
  onEnd: () => void
  onDelete: () => void
}) {
  const router = useRouter()
  const requestLeave = useRequestLeave()
  const template = templates.find((item) => item.id === info.defaultTemplateId)
  const missing = info.defaultTemplateId != null && !template
  const templateName = info.defaultTemplateId == null ? '' : (template?.name ?? '삭제된 템플릿')
  const rows = [
    ['학원명', info.academyName],
    ['수업 요일', dayRange(info.dayOfWeek)],
    ['수업 템플릿', templateName],
  ]

  return (
    <div className={`${kit.page} ${styles.screen}`}>
      <MobileAppBar
        onBack={() => requestLeave('back')}
        title={
          <span className={styles.barTitle}>
            <span className={styles.ellipsis}>{info.name || savedName}</span>
            {info.academyName ? <span className={styles.barSub}>{info.academyName}</span> : null}
          </span>
        }
      >
        {editing ? null : (
          <MobileSmallButton tone="gray" onClick={onEdit}>
            <MobileIcon name="pencil-16" size={16} />반 수정
          </MobileSmallButton>
        )}
      </MobileAppBar>

      <div className={styles.detailBody} data-editing={editing}>
        <section className={styles.panel}>
          <Heading title="반 정보" />
          {editing ? (
            <>
              <FormInput label="반 이름" required value={info.name} onValue={(name) => onChange({ name })} />
              <FormInput label="학원명" required value={info.academyName} onValue={(academyName) => onChange({ academyName })} />
              <FormGroup label="수업 요일" required>
                <DayPicker value={info.dayOfWeek} onToggle={onToggleDay} />
              </FormGroup>
              <FormSelect
                label="수업 템플릿"
                value={info.defaultTemplateId == null ? '' : String(info.defaultTemplateId)}
                onChange={(value) => onChange({ defaultTemplateId: value ? Number(value) : null })}
                options={[
                  { label: '선택 안 함', value: '' },
                  ...(missing ? [{ label: '삭제된 템플릿', value: String(info.defaultTemplateId) }] : []),
                  ...templates.map((item) => ({ label: item.name, value: String(item.id) })),
                ]}
              />
            </>
          ) : (
            <dl className={styles.infoList}>
              {rows.map(([label, value]) => (
                <div key={label} className={styles.infoRow}>
                  <dt>{label}</dt>
                  <dd>{value.trim() ? value : '-'}</dd>
                </div>
              ))}
            </dl>
          )}
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHead}>
            <Heading title="학생 명단" count={`${students.length}명`} gap />
            {editing ? (
              <MobileTextButton icon="plus-16" onClick={onEnroll}>
                학생 등록
              </MobileTextButton>
            ) : null}
          </div>
          {editing && students.length > 0 ? (
            <div className={styles.actions}>
              <MobileSmallButton tone="outline" compact disabled={!canSelectAll} onClick={onSelectAll}>
                전체 선택
              </MobileSmallButton>
              <button type="button" className={styles.danger} disabled={selectedIds.length === 0} onClick={onRemove}>
                삭제({selectedIds.length})
              </button>
            </div>
          ) : null}
          <div className={styles.roster}>
            {students.length === 0 ? (
              <p className={kit.empty}>이 반에 등록된 학생이 없어요.</p>
            ) : (
              <StudentCards
                students={students}
                className={savedName}
                selectionMode={editing}
                selectedIds={selectedIds}
                onToggle={onToggleStudent}
                onOpen={(id) => router.push(`/students/${id}`)}
              />
            )}
          </div>
        </section>

        {editing ? (
          <section className={styles.panel}>
            <div className={styles.dangerBox}>
              <h2 className={styles.dangerTitle}>반 종료</h2>
              <p className={styles.dangerText}>{'학기가 끝났거나 더 이상 수업이 없다면\n반을 종료할 수 있어요.'}</p>
              <MobileSmallButton tone="outline" full onClick={onEnd}>
                반 종료하기
              </MobileSmallButton>
            </div>
            <div className={styles.dangerBox}>
              <h2 className={styles.dangerTitle}>반 삭제</h2>
              <p className={styles.dangerText}>{'반을 삭제하면 학생 배정이 해제되지만,\n수업 기록은 그대로 남아요.'}</p>
              <button type="button" className={styles.danger} data-full="true" onClick={onDelete}>
                반 삭제하기
              </button>
            </div>
          </section>
        ) : null}
      </div>

      {editing ? (
        <div className={styles.footer}>
          <MobileActions>
            <MobileButton tone="gray" disabled={saving} onClick={onCancel}>
              취소
            </MobileButton>
            <MobileButton disabled={saving} onClick={onSave}>
              {saving ? '저장 중…' : '저장'}
            </MobileButton>
          </MobileActions>
        </div>
      ) : null}
    </div>
  )
}
