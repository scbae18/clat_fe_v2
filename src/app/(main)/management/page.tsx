'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useState, useEffect, useMemo } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import Text from '@/components/common/Text'
import useDisclosure from '@/hooks/useDisclosure'
import { classService, type Class } from '@/services/class'
import { apiErrorMessage } from '@/lib/api/http'
import { hangulIncludes } from '@/lib/hangulSearch'
import TabIndicator from '@/components/common/TabIndicator/TabIndicator'
import { tabBarMotion } from '@/components/common/TabIndicator/tabIndicator.css'
import { useTabIndicator } from '@/components/common/TabIndicator/useTabIndicator'
import { useTabPanelMotion } from '@/components/common/TabIndicator/useTabPanelMotion'
import Button from '@/components/common/Button'
import PlusIcon from '@/assets/icons/icon-plus.svg'
import UploadIcon from '@/assets/icons/icon-upload.svg'
import AddCard from '@/components/common/AddCard'
import Dropdown from '@/components/common/Dropdown'
import ClassCard from './_components/ClassCard/ClassCard'
import PlusCircleIcon from '@/assets/icons/icon-plus-circle.svg'
import {
  tabStyle,
  tabActiveStyle,
  pageTitleStyle,
  pageHeaderStyle,
  tabContainerStyle,
  tabGroupStyle,
  tabMetaStyle,
  filterRowStyle,
  studentToolbarActionsStyle,
  excelAddButtonStyle,
  gridStyle,
} from './management.css'
import ClassFormModal, { type ClassFormData } from './_components/ClassFormModal/ClassFormModal'
import StudentTable, {
  renderStudentClasses,
  studentClassesTitle,
} from './_components/StudentTable/StudentTable'
import StudentNameSearchBar, {
  emptyStateIconStyle,
  emptyStateStyle,
} from '@/components/common/StudentNameSearchBar'
import UsersIcon from '@/assets/icons/icon-users.svg'
import AddStudentFormModal, { type StudentFormData } from '@/components/student/AddStudentFormModal/AddStudentFormModal'
import BulkUploadModal from './_components/BulkUploadModal/BulkUploadModal'
import ConfirmModal from '@/components/mobile/ResponsiveConfirmModal'
import { MobileDialog } from '@/components/mobile/MobileUi'
import { MobileSmallButton } from '@/components/mobile/MobileKit'
import { useIsPhone } from '@/hooks/useIsPhone'
import { MobileClassList, MobileManagement, MobileStudentList } from './_components/MobileManagement/MobileManagement'
import { bulkResultMessage, studentService } from '@/services/student'
import type { Student } from '@/types/student'
import { useToastStore } from '@/stores/toastStore'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import { sortStudents, type StudentSortKey } from '@/lib/sortStudents'
import { nextDisplayedGrade } from '@/lib/studentGrade'
import { billingService } from '@/services/billing'
import { isEnforcedBilling } from '@/lib/billingView'
import useToggleArray from '@/hooks/useToggleArray'

const STUDENT_SORT_OPTIONS: { label: string; value: StudentSortKey }[] = [
  { label: '이름 순', value: 'name' },
  { label: '학교 순', value: 'school' },
  { label: '학년 순', value: 'grade' },
]

const FILTER_OPTIONS = [
  { label: '전체', value: 'all' },
  { label: '진행 중', value: 'active' },
  { label: '종료', value: 'ended' },
]

const DAY_NAMES = ['일', '월', '화', '수', '목', '금', '토']

function formatClassDate(iso: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul',
    year: '2-digit',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date(iso))
  const pick = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? ''
  return `${pick('year')}.${pick('month')}.${pick('day')}`
}

function ManagementContent() {
  const router = useRouter()
  const isPhone = useIsPhone()
  const searchParams = useSearchParams()
  const tab = searchParams.get('tab') ?? 'class'
  const { barRef, ready } = useTabIndicator(tab, 'management-tabs')
  const { viewTab, panelMotionClass } = useTabPanelMotion(tab)
  const [filter, setFilter] = useState('active')

  const [students, setStudents] = useState<Student[]>([])
  const [isLoadingStudents, setIsLoadingStudents] = useState(false)
  const [studentSearchQuery, setStudentSearchQuery] = useState('')
  const [studentSortKey, setStudentSortKey] = useState<StudentSortKey>('name')
  const [limitOpen, setLimitOpen] = useState(false)
  const queryClient = useQueryClient()
  const billingQuery = useQuery({
    queryKey: ['billing', 'me'],
    queryFn: () => billingService.me(),
    refetchOnWindowFocus: false,
    retry: false,
  })
  const billing = billingQuery.data
  const studentLimit = isEnforcedBilling(billing) ? billing.students.limit : null
  const studentCount = isEnforcedBilling(billing) ? billing.students.count : null
  const atStudentLimit = studentLimit != null && studentCount != null && studentCount >= studentLimit
  const addToast = useToastStore((s) => s.addToast)
  const tour = useTutorial()
  const formatSchedule = (schedules: { day_of_week: number }[]) =>
    schedules.map((s) => DAY_NAMES[s.day_of_week]).join('·')

  useEffect(() => {
    if (tab !== 'students') return
    setIsLoadingStudents(true)
    studentService
      .getStudents()
      .then((res) => setStudents(res.data))
      .catch((err) => console.error('학생 목록 조회 실패', err))
      .finally(() => setIsLoadingStudents(false))
  }, [tab])

  const [classes, setClasses] = useState<Class[]>([])
  const [isLoadingClasses, setIsLoadingClasses] = useState(false)

  useEffect(() => {
    if (tab !== 'class') return
    setIsLoadingClasses(true)
    classService
      .getClasses(filter === 'all' ? undefined : { status: filter as 'active' | 'ended' })
      .then((res) => setClasses(res.data))
      .catch((err) => console.error('반 목록 조회 실패', err))
      .finally(() => setIsLoadingClasses(false))
  }, [tab, filter])

  const addClass = useDisclosure()
  const addStudent = useDisclosure()
  const bulkUpload = useDisclosure()
  const [bulkDeletePending, setBulkDeletePending] = useState(false)
  const [gradeBumpPending, setGradeBumpPending] = useState(false)
  const [isBumpingGrades, setIsBumpingGrades] = useState(false)
  const [isStudentSelectionMode, setIsStudentSelectionMode] = useState(false)
  const {
    items: selectedStudentIds,
    toggle: toggleStudentSelect,
    set: setSelectedStudentIds,
  } = useToggleArray<number>()

  const filteredStudents = useMemo(() => {
    const query = studentSearchQuery.trim().toLowerCase()
    const matched = query
      ? students.filter((s) => hangulIncludes(s.name, query))
      : students
    return sortStudents(matched, studentSortKey)
  }, [students, studentSearchQuery, studentSortKey])

  useEffect(() => {
    if (tab === 'students') return
    setIsStudentSelectionMode(false)
    setGradeBumpPending(false)
    setSelectedStudentIds((prev) => (prev.length === 0 ? prev : []))
  }, [tab, setSelectedStudentIds])

  const exitStudentSelectionMode = () => {
    setIsStudentSelectionMode(false)
    setSelectedStudentIds([])
  }

  const handleToggleSelectAllStudents = () => {
    if (selectedStudentIds.length === filteredStudents.length) {
      setSelectedStudentIds([])
      return
    }
    setSelectedStudentIds(filteredStudents.map((s) => s.id))
  }

  const bumpableStudents = students.filter(
    (student) =>
      selectedStudentIds.includes(student.id) &&
      !student.locked &&
      nextDisplayedGrade(student.grade) != null,
  )

  const handleBumpGrades = async () => {
    if (isBumpingGrades) return
    if (bumpableStudents.length === 0) {
      setGradeBumpPending(false)
      addToast({ variant: 'warning', message: '올릴 학년이 없어요.' })
      return
    }
    setIsBumpingGrades(true)
    try {
      const results = await Promise.allSettled(
        bumpableStudents.map((student) => {
          const nextGrade = nextDisplayedGrade(student.grade)
          if (!nextGrade) return Promise.resolve(student)
          return studentService.updateStudent(student.id, { grade: nextGrade })
        }),
      )
      const updatedById = new Map<number, Student>()
      let failedCount = 0
      results.forEach((result, index) => {
        if (result.status === 'fulfilled') {
          updatedById.set(bumpableStudents[index].id, result.value)
          return
        }
        failedCount += 1
      })
      if (updatedById.size > 0) {
        setStudents((prev) =>
          prev.map((student) => {
            const updated = updatedById.get(student.id)
            return updated ? { ...student, grade: updated.grade } : student
          }),
        )
      }
      if (failedCount === 0) {
        addToast({
          variant: 'success',
          message: `${updatedById.size}명의 학년을 올렸어요.`,
        })
      } else if (updatedById.size > 0) {
        addToast({
          variant: 'warning',
          message: `${updatedById.size}명의 학년을 올렸고, ${failedCount}명은 올리지 못했어요.`,
        })
      } else {
        addToast({ variant: 'error', message: '학년을 올리지 못했어요.' })
      }
    } catch (err) {
      console.error('학년 올리기 실패', err)
      addToast({ variant: 'error', message: '학년을 올리지 못했어요.' })
    } finally {
      setIsBumpingGrades(false)
      setGradeBumpPending(false)
      exitStudentSelectionMode()
    }
  }

  const handleBulkDeleteStudents = async () => {
    if (selectedStudentIds.length === 0) return
    try {
      const result = await studentService.bulkDeleteStudents(selectedStudentIds)
      const deletedIds = new Set(selectedStudentIds)
      setStudents((prev) => prev.filter((s) => !deletedIds.has(s.id)))
      exitStudentSelectionMode()
      addToast({
        variant: 'success',
        message: `${result.deleted_count}명의 학생이 삭제됐어요.`,
      })
    } catch (err) {
      console.error('학생 선택 삭제 실패', err)
      addToast({ variant: 'error', message: '학생 삭제에 실패했어요.' })
    } finally {
      setBulkDeletePending(false)
    }
  }

  const handleCreateClass = async (data: ClassFormData) => {
    try {
      const created = await classService.createClass({
        academy_name: data.academyName,
        name: data.name,
        day_of_week: data.dayOfWeek,
        ...(data.defaultTemplateId != null
          ? { default_template_id: data.defaultTemplateId }
          : {}),
      })
      if (data.studentIds.length > 0) {
        await classService.addStudents(created.id, data.studentIds)
      }
      const res = await classService.getClasses(
        filter === 'all' ? undefined : { status: filter as 'active' | 'ended' }
      )
      setClasses(res.data)
      addClass.close()
      addToast({
        variant: 'success',
        message: '\uBC18\uC774 \uCD94\uAC00\uB418\uC5C8\uC5B4\uC694.',
      })
    } catch (err) {
      console.error('반 생성 실패', err)
      addToast({ variant: 'error', message: '반 생성에 실패했어요.' })
    }
}

  const handleBulkUpload = async (file: File) => {
  try {
    const bulkRes = await studentService.bulkCreateStudents(file)
    addToast({
      variant: 'success',
      message: bulkResultMessage(bulkRes),
    })
    await queryClient.invalidateQueries({ queryKey: ['billing', 'me'] })
    studentService
      .getStudents()
      .then((r) => setStudents(r.data))
  } catch (err) {
    addToast({
      variant: 'error',
      message: apiErrorMessage(err, '엑셀 업로드에 실패했어요.'),
    })
  }
}

  const handleCreateStudent = async (data: StudentFormData) => {
  const newStudent = await studentService.createStudent(data)
  setStudents((prev) => [...prev, newStudent])
  await queryClient.invalidateQueries({ queryKey: ['billing', 'me'] })
  addToast({ variant: 'success', message: '학생이 등록됐어요.' })
}

const requestGradeBump = () => {
    if (selectedStudentIds.length === 0) return
    if (bumpableStudents.length === 0) {
      addToast({ variant: 'warning', message: '올릴 학년이 없어요.' })
      return
    }
    setGradeBumpPending(true)
  }

  const confirmLimit = () => {
    setLimitOpen(false)
    if (isEnforcedBilling(billing) && billing.status !== 'GRANT') {
      router.push('/me')
    }
  }
  const limitTitle =
    isEnforcedBilling(billing) && billing.status === 'PAST_DUE'
      ? `결제가 되지 않아 지금은 학생 ${billing.students.limit ?? 10}명까지만 등록할 수 있어요.`
      : isEnforcedBilling(billing)
        ? `${billing.plan.name} 요금제는 학생 ${billing.students.limit}명까지 등록할 수 있어요.`
        : '학생을 더 등록할 수 없어요.'
  const limitDescriptions =
    isEnforcedBilling(billing) && billing.status === 'PAST_DUE'
      ? ['결제되면 원래 요금제로 돌아와요.']
      : isEnforcedBilling(billing) && billing.status === 'GRANT'
        ? ['더 큰 요금제가 필요하면 010-7324-7708 로 문의해 주세요.']
        : ['더 등록하려면 요금제를 올려 주세요.']
  const limitLabel = isEnforcedBilling(billing) && billing.status === 'GRANT' ? '닫기' : '요금제 보기'

  const studentConfirms = (
      <>
      <ConfirmModal
      isOpen={gradeBumpPending}
      onClose={() => {
        if (!isBumpingGrades) setGradeBumpPending(false)
      }}
      onConfirm={() => {
        void handleBumpGrades()
      }}
      title="학년을 올릴까요?"
      descriptions={[
        '선택한 학생 중 n학년으로 저장된 학년만 1학년씩 올라가요.',
        '다르게 저장된 학년은 그대로 둬요.',
      ]}
      confirmLabel="올리기"
      />

      <ConfirmModal
      isOpen={bulkDeletePending}
      onClose={() => setBulkDeletePending(false)}
      onConfirm={handleBulkDeleteStudents}
      title={
        selectedStudentIds.length === 1
          ? `‘${students.find((student) => student.id === selectedStudentIds[0])?.name ?? '학생'}’ 학생을 삭제할까요?`
          : `선택한 ${selectedStudentIds.length}명의 학생을 삭제할까요?`
      }
      descriptions={
        selectedStudentIds.length > 1
          ? [
              students
                .filter((student) => selectedStudentIds.includes(student.id))
                .map((student) => student.name)
                .join(', '),
              '삭제 후에는 복구할 수 없어요.',
            ]
          : ['삭제 후에는 복구할 수 없어요.']
      }
      confirmLabel="삭제"
      confirmVariant="danger"
      />
    </>
  )

  if (isPhone == null) return null
  if (isPhone) {
    const isGrant = isEnforcedBilling(billing) && billing.status === 'GRANT'
    return (
      <MobileManagement tab={tab} onTab={(next) => router.push(`/management?tab=${next}`)}>
        {tab === 'class' && (
          <>
            <MobileClassList
              classes={classes}
              loading={isLoadingClasses}
              filter={filter}
              onFilter={setFilter}
              onAdd={addClass.open}
              formatDate={formatClassDate}
              onChanged={() => {
                classService
                  .getClasses(filter === 'all' ? undefined : { status: filter as 'active' | 'ended' })
                  .then((res) => setClasses(res.data))
                  .catch((err) => console.error('반 목록 조회 실패', err))
              }}
            />
            <ClassFormModal isOpen={addClass.isOpen} onClose={addClass.close} onConfirm={handleCreateClass} mode="add" />
          </>
        )}
        {tab === 'students' && (
          <>
            <MobileStudentList
              students={filteredStudents}
              total={students.length}
              loading={isLoadingStudents}
              query={studentSearchQuery}
              onQuery={setStudentSearchQuery}
              sort={studentSortKey}
              onSort={setStudentSortKey}
              limit={studentLimit != null && studentCount != null ? { count: studentCount, max: studentLimit } : null}
              selecting={isStudentSelectionMode}
              selectedIds={selectedStudentIds}
              bumping={isBumpingGrades}
              onAdd={() => (atStudentLimit ? setLimitOpen(true) : addStudent.open())}
              onStartSelect={() => {
                setIsStudentSelectionMode(true)
                setSelectedStudentIds([])
              }}
              onCancelSelect={exitStudentSelectionMode}
              onSelectAll={handleToggleSelectAllStudents}
              onToggle={toggleStudentSelect}
              onBump={requestGradeBump}
              onDelete={() => setBulkDeletePending(true)}
            />
            <BulkUploadModal isOpen={bulkUpload.isOpen} onClose={bulkUpload.close} onConfirm={handleBulkUpload} />
            <AddStudentFormModal
              isOpen={addStudent.isOpen}
              onClose={addStudent.close}
              onConfirm={handleCreateStudent}
              onOpenBulk={bulkUpload.open}
            />
            <MobileDialog
              open={limitOpen}
              centered
              onClose={() => setLimitOpen(false)}
              onConfirm={confirmLimit}
              title={limitTitle}
              description={limitDescriptions.join('\n')}
              confirmLabel={limitLabel}
              cancelLabel={isGrant ? null : '닫기'}
            >
              <MobileSmallButton
                tone="soft"
                full
                onClick={() => {
                  setLimitOpen(false)
                  bulkUpload.open()
                }}
              >
                엑셀로 일괄 등록
              </MobileSmallButton>
            </MobileDialog>
            {studentConfirms}
          </>
        )}
      </MobileManagement>
    )
  }

  return (
    <>
      <header className={pageHeaderStyle}>
        <Text variant="display" as="h1" className={pageTitleStyle}>
          학생·반 관리
        </Text>
        <div className={tabContainerStyle}>
          <div className={`${tabGroupStyle} ${tabBarMotion}`} ref={barRef}>
            <button
              className={tab === 'class' ? tabActiveStyle : tabStyle}
              data-tab-active={tab === 'class' ? 'true' : 'false'}
              onClick={() => router.push('/management?tab=class')}
              data-tour="class-tab"
            >
              반
            </button>
            <button
              className={tab === 'students' ? tabActiveStyle : tabStyle}
              data-tab-active={tab === 'students' ? 'true' : 'false'}
              onClick={() => router.push('/management?tab=students')}
              data-tour="students-tab"
            >
              학생
            </button>
            <TabIndicator ready={ready} />
          </div>
          {tab === 'students' && studentLimit != null && studentCount != null ? (
            <Text
              className={tabMetaStyle}
              variant="bodyMd"
              color={studentLimit - studentCount <= 3 ? 'warning500' : 'gray700'}
            >
              학생 {studentCount} / {studentLimit}명
              {studentLimit - studentCount <= 3 && studentLimit - studentCount > 0 ? ' · 곧 한도예요' : ''}
            </Text>
          ) : null}
        </div>
      </header>
      <div className={panelMotionClass || undefined}>
      {viewTab === 'class' && (
        <>
          <div className={filterRowStyle}>
            <Dropdown
              appearance="toggle"
              options={FILTER_OPTIONS}
              value={filter}
              onChange={setFilter}
              placeholder="전체"
            />
            <Button
              variant="primary"
              size="sm"
              leftIcon={<PlusIcon width={20} height={20} />}
              onClick={addClass.open}
            >
              반 추가
            </Button>
          </div>
          <div className={gridStyle}>
            {classes.map((cls) => (
              <ClassCard
                key={cls.id}
                id={cls.id}
                name={cls.name}
                academyName={cls.academy_name}
                schedule={formatSchedule(cls.schedules)}
                studentCount={cls.student_count}
                isEnded={!!cls.ended_at}
                startDate={cls.created_at ? formatClassDate(cls.created_at) : undefined}
                endDate={cls.ended_at ? formatClassDate(cls.ended_at) : undefined}
                tourAnchor={tour.classId === cls.id ? 'tutorial-class' : undefined}
              />
            ))}
            <AddCard
              icon={<PlusCircleIcon width={36} height={36} />}
              label="반 추가"
              onClick={addClass.open}
              data-tour="class-add"
            />

            <ClassFormModal
              isOpen={addClass.isOpen}
              onClose={addClass.close}
              onConfirm={handleCreateClass}
              mode="add"
            />
          </div>
        </>
      )}
      {viewTab === 'students' && (
        <>
          <BulkUploadModal
            isOpen={bulkUpload.isOpen}
            onClose={bulkUpload.close}
            onConfirm={handleBulkUpload}
          />
          <AddStudentFormModal
            isOpen={addStudent.isOpen}
            onClose={addStudent.close}
            onConfirm={handleCreateStudent}
          />
          <ConfirmModal
            isOpen={limitOpen}
            onClose={() => setLimitOpen(false)}
            onConfirm={confirmLimit}
            title={limitTitle}
            descriptions={limitDescriptions}
            confirmLabel={limitLabel}
            cancelLabel="닫기"
          />
          <StudentNameSearchBar
            value={studentSearchQuery}
            onChange={setStudentSearchQuery}
            totalCount={students.length}
            filteredCount={filteredStudents.length}
            sortValue={studentSortKey}
            sortOptions={STUDENT_SORT_OPTIONS}
            onSortChange={(value) => {
              if (value === 'name' || value === 'school' || value === 'grade') {
                setStudentSortKey(value)
              }
            }}
            selectionMode={isStudentSelectionMode}
            selectedCount={selectedStudentIds.length}
            onStartSelection={() => {
              setIsStudentSelectionMode(true)
              setSelectedStudentIds([])
            }}
            onCancelSelection={exitStudentSelectionMode}
            onSelectAll={handleToggleSelectAllStudents}
            onConfirmDelete={() => setBulkDeletePending(true)}
            trailing={
              <div className={studentToolbarActionsStyle}>
                <Button
                  variant="outlined"
                  size="sm"
                  className={excelAddButtonStyle}
                  leftIcon={<UploadIcon width={16} height={16} />}
                  onClick={bulkUpload.open}
                  data-tour="students-bulk"
                >
                  엑셀로 추가
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<PlusIcon width={20} height={20} />}
                  onClick={() => (atStudentLimit ? setLimitOpen(true) : addStudent.open())}
                  data-tour="students-register"
                >
                  학생 추가
                </Button>
              </div>
            }
          />
          {filteredStudents.length === 0 ? (
            <div className={emptyStateStyle} role="status">
              <UsersIcon width={24} height={24} className={emptyStateIconStyle} aria-hidden />
              <span>
                {students.length === 0 ? '등록된 학생이 없어요.' : '검색 결과가 없어요.'}
              </span>
            </div>
          ) : (
            <StudentTable
              students={filteredStudents}
              separateSchoolGrade
              selectionMode={isStudentSelectionMode}
              showCheckbox={isStudentSelectionMode}
              selectedIds={selectedStudentIds}
              onToggleSelect={toggleStudentSelect}
              onBumpGrades={requestGradeBump}
              bumpingGrades={isBumpingGrades}
              middleColumns={[
                {
                  header: '소속 반',
                  render: renderStudentClasses,
                  getTitle: studentClassesTitle,
                },
              ]}
              onRowClick={
                isStudentSelectionMode
                  ? undefined
                  : (id) => router.push(`/students/${id}`)
              }
            />
          )}

          {studentConfirms}

        </>
      )}
      </div>
    </>
  )
}

export default function ManagementPage() {
  return (
    <Suspense>
      <ManagementContent />
    </Suspense>
  )
}
