'use client'

import { useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { MobileDialog, MobileIcon, ProfileAvatarButton } from '@/components/mobile/MobileUi'
import { MobileAppBar, MobileMenuSheet, MobileSearch, MobileSmallButton, MobileTextButton } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import { hangulIncludes } from '@/lib/hangulSearch'
import { objectParticle } from '@/lib/objectParticle'
import type { StudentSortKey } from '@/lib/sortStudents'
import { classService, type Class } from '@/services/class'
import { useToastStore } from '@/stores/toastStore'
import type { Student } from '@/types/student'
import { Heading, OptionSheet, StudentCards, Tabs, dayList } from './MobileManagementShared'
import * as styles from './MobileManagement.css'

const FILTERS = [
  { label: '전체', value: 'all', title: '전체 반' },
  { label: '진행 중', value: 'active', title: '진행 중인 반' },
  { label: '종료', value: 'ended', title: '종료된 반' },
]
const SORTS: Array<{ label: string; value: StudentSortKey }> = [
  { label: '이름순', value: 'name' },
  { label: '학교순', value: 'school' },
  { label: '학년순', value: 'grade' },
]

export function MobileManagement({
  tab,
  onTab,
  children,
}: {
  tab: string
  onTab: (tab: string) => void
  children: ReactNode
}) {
  return (
    <div className={`${kit.page} ${styles.screen}`}>
      <MobileAppBar title="학생 · 반 관리">
        <ProfileAvatarButton tone="brand" />
      </MobileAppBar>
      <div className={styles.body}>
        <Tabs
          label="학생 · 반 관리"
          value={tab}
          onChange={onTab}
          items={[
            { id: 'class', label: '반', tour: 'class-tab' },
            { id: 'students', label: '학생', tour: 'students-tab' },
          ]}
        />
        {children}
      </div>
    </div>
  )
}

function Picker({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className={styles.picker} aria-haspopup="dialog" onClick={onClick}>
      {label}
      <MobileIcon name="chevron-down-dark" size={16} />
    </button>
  )
}

export function MobileClassList({
  classes,
  loading,
  filter,
  onFilter,
  onAdd,
  onChanged,
  formatDate,
}: {
  classes: Class[]
  loading: boolean
  filter: string
  onFilter: (value: string) => void
  onAdd: () => void
  onChanged: () => void
  formatDate: (iso: string) => string
}) {
  const router = useRouter()
  const tour = useTutorial()
  const addToast = useToastStore((s) => s.addToast)
  const [query, setQuery] = useState('')
  const [picking, setPicking] = useState(false)
  const [menu, setMenu] = useState<Class | null>(null)
  const [confirm, setConfirm] = useState<{ kind: 'end' | 'delete'; target: Class } | null>(null)
  const [busy, setBusy] = useState(false)

  const current = FILTERS.find((item) => item.value === filter) ?? FILTERS[0]
  const searching = query.trim() !== ''
  const shown = searching ? classes.filter((cls) => hangulIncludes(cls.name, query.trim())) : classes

  const run = async () => {
    if (!confirm || busy) return
    const ending = confirm.kind === 'end'
    setBusy(true)
    try {
      if (ending) await classService.endClass(confirm.target.id)
      else await classService.deleteClass(confirm.target.id)
      addToast({ variant: 'success', message: ending ? '반이 종료됐어요.' : '반이 삭제됐어요.' })
      setConfirm(null)
      onChanged()
    } catch {
      addToast({ variant: 'error', message: ending ? '반 종료에 실패했어요.' : '반 삭제에 실패했어요.' })
    } finally {
      setBusy(false)
    }
  }

  const targetName = confirm ? `${confirm.target.name}${objectParticle(confirm.target.name)}` : ''

  return (
    <>
      <div className={styles.search}>
        <MobileSearch value={query} onChange={setQuery} placeholder="반 이름 검색" />
      </div>
      <section className={styles.section}>
        <Heading title={current.title} count={shown.length} />
        <div className={styles.toolbar}>
          <Picker label={current.label} onClick={() => setPicking(true)} />
          <div className={styles.toolbarActions}>
            <MobileTextButton icon="plus-16" onClick={onAdd} data-tour="class-add">
              반 추가
            </MobileTextButton>
          </div>
        </div>
        <div className={styles.classList}>
          {shown.length === 0 && (searching || filter === 'ended') && !loading ? (
            <p className={kit.empty} role="status">
              {searching ? '검색 결과가 없어요.' : '종료된 반이 없어요.'}
            </p>
          ) : null}
          {shown.map((cls) => {
            const ended = Boolean(cls.ended_at)
            const days = dayList(cls.schedules.map((schedule) => schedule.day_of_week))
            return (
              <article
                key={cls.id}
                className={styles.classCard}
                data-ended={ended}
                data-tour={tour.classId === cls.id ? 'tutorial-class' : undefined}
              >
                <div className={styles.classTop}>
                  <span className={styles.classKind}>
                    <span className={styles.ellipsis}>{cls.academy_name}</span>
                    {ended ? <span className={styles.ended}>종료</span> : null}
                  </span>
                  {ended ? (
                    cls.created_at && cls.ended_at ? (
                      <span className={styles.period}>
                        {formatDate(cls.created_at)} ~ {formatDate(cls.ended_at)}
                      </span>
                    ) : null
                  ) : (
                    <button
                      type="button"
                      className={styles.more}
                      aria-label={`${cls.name} 메뉴`}
                      aria-haspopup="dialog"
                      onClick={() => setMenu(cls)}
                    >
                      <MobileIcon name="more" size={16} />
                    </button>
                  )}
                </div>
                <button type="button" className={styles.className} onClick={() => router.push(`/management/${cls.id}`)}>
                  {cls.name}
                </button>
                <div className={styles.classMeta}>
                  {days ? (
                    <span className={styles.classMetaItem}>
                      <MobileIcon name={ended ? 'calendar-16-sub' : 'calendar-16'} size={16} />
                      {days}
                    </span>
                  ) : null}
                  <span className={styles.classMetaItem}>
                    <MobileIcon name={ended ? 'users-16-sub' : 'users-16'} size={16} />
                    학생 {cls.student_count}명
                  </span>
                </div>
              </article>
            )
          })}
          <button type="button" className={styles.addCard} onClick={onAdd}>
            <MobileIcon name="plus-circle" size={36} />반 추가
          </button>
        </div>
      </section>

      <OptionSheet open={picking} title="반 보기" value={filter} options={FILTERS} onSelect={onFilter} onClose={() => setPicking(false)} />
      <MobileMenuSheet
        open={menu != null}
        title={menu?.name ?? ''}
        onClose={() => setMenu(null)}
        items={
          menu
            ? [
                { label: '반 수정', onSelect: () => router.push(`/management/${menu.id}?edit=1`) },
                { label: '반 종료', onSelect: () => setConfirm({ kind: 'end', target: menu }) },
                { label: '반 삭제', danger: true, onSelect: () => setConfirm({ kind: 'delete', target: menu }) },
              ]
            : []
        }
      />
      <MobileDialog
        open={confirm != null}
        centered
        busy={busy}
        onClose={() => setConfirm(null)}
        onConfirm={() => void run()}
        title={confirm?.kind === 'end' ? `${targetName} 종료할까요?` : `${targetName} 삭제할까요?`}
        description={
          confirm?.kind === 'end'
            ? '수업 입력 목록에서 빠지고,\n지금까지의 기록은 그대로 남아요.'
            : '학생 배정이 풀리고, 지금까지의 수업 기록은 그대로 남아요.'
        }
        confirmLabel={confirm?.kind === 'end' ? '종료' : '지우기'}
        tone={confirm?.kind === 'end' ? 'primary' : 'danger'}
      />
    </>
  )
}

export function MobileStudentList({
  students,
  total,
  loading,
  query,
  onQuery,
  sort,
  onSort,
  limit,
  selecting,
  selectedIds,
  bumping,
  onAdd,
  onStartSelect,
  onCancelSelect,
  onSelectAll,
  onToggle,
  onBump,
  onDelete,
}: {
  students: Student[]
  total: number
  loading: boolean
  query: string
  onQuery: (value: string) => void
  sort: StudentSortKey
  onSort: (value: StudentSortKey) => void
  limit: { count: number; max: number } | null
  selecting: boolean
  selectedIds: number[]
  bumping: boolean
  onAdd: () => void
  onStartSelect: () => void
  onCancelSelect: () => void
  onSelectAll: () => void
  onToggle: (id: number) => void
  onBump: () => void
  onDelete: () => void
}) {
  const router = useRouter()
  const [picking, setPicking] = useState(false)
  const searching = query.trim() !== ''
  const left = limit ? limit.max - limit.count : 0

  return (
    <>
      <div className={styles.search}>
        <MobileSearch value={query} onChange={onQuery} placeholder="학생 이름 검색" />
      </div>
      <section className={styles.section}>
        <Heading title={selecting ? '선택한 학생' : searching ? '검색 결과' : '전체 학생'} count={selecting ? selectedIds.length : students.length}>
          {searching && !selecting ? <span className={styles.total}>/ {total}</span> : null}
          {limit ? (
            <span className={styles.limit} data-warn={left <= 3}>
              {limit.count} / {limit.max}명{left <= 3 && left > 0 ? ' · 곧 한도예요' : ''}
            </span>
          ) : null}
        </Heading>
        {selecting ? (
          <div className={styles.selectBar}>
            <div className={styles.actions}>
              <MobileSmallButton tone="gray" compact onClick={onCancelSelect}>
                취소
              </MobileSmallButton>
              <MobileSmallButton tone="outline" compact disabled={students.length === 0} onClick={onSelectAll}>
                전체 선택
              </MobileSmallButton>
            </div>
            <div className={styles.actions}>
              <MobileSmallButton tone="soft" compact disabled={bumping || selectedIds.length === 0} onClick={onBump}>
                학년 올리기
              </MobileSmallButton>
              <button type="button" className={styles.danger} disabled={selectedIds.length === 0} onClick={onDelete}>
                삭제({selectedIds.length})
              </button>
            </div>
          </div>
        ) : (
          <div className={styles.toolbar}>
            <Picker label={SORTS.find((item) => item.value === sort)?.label ?? '이름순'} onClick={() => setPicking(true)} />
            <div className={styles.toolbarActions}>
              {total > 0 ? (
                <MobileTextButton muted onClick={onStartSelect}>
                  학생 편집
                </MobileTextButton>
              ) : null}
              <MobileTextButton icon="plus-16" onClick={onAdd} data-tour="students-register">
                학생 추가
              </MobileTextButton>
            </div>
          </div>
        )}
        {students.length === 0 ? (
          <p className={kit.empty} role="status">
            {loading && total === 0 ? '불러오는 중이에요.' : total === 0 ? '등록된 학생이 없어요.' : '검색 결과가 없어요.'}
          </p>
        ) : (
          <StudentCards
            students={students}
            selectionMode={selecting}
            selectedIds={selectedIds}
            onToggle={onToggle}
            onOpen={(id) => router.push(`/students/${id}`)}
          />
        )}
      </section>
      <OptionSheet open={picking} title="정렬" value={sort} options={SORTS} onSelect={onSort} onClose={() => setPicking(false)} />
    </>
  )
}
