'use client'

import { use, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Text from '@/components/common/Text'
import Button from '@/components/common/Button'
import ArrowLeftIcon from '@/assets/icons/icon-arrow-left.svg'
import ChevronDownIcon from '@/assets/icons/icon-chevron-down.svg'
import ClockStopwatchIcon from '@/assets/icons/icon-clock-stopwatch.svg'
import MessageIcon from '@/assets/icons/icon-message.svg'
import LessonSaveButton from './_components/LessonSaveButton/LessonSaveButton'
import LessonTable from './_components/LessonTableSection/LessonTableSection'
import LessonSectionHeading from './_components/LessonSectionHeading/LessonSectionHeading'
import CommonContent from './_components/CommonContent/CommonContent'
import ProgressBar from './_components/ProgressBar/ProgressBar'
import AlimtalkSendModal from './_components/AlimtalkSendModal/AlimtalkSendModal'
import ConfirmModal from '@/components/mobile/ResponsiveConfirmModal'
import { useIsPhone } from '@/hooks/useIsPhone'
import { itemRef } from '@/lib/lessonItemRef'
import MobileLessonDetail, { MobileMissingTemplate } from './_components/MobileLessonDetail/MobileLessonDetail'
import MobileCommonContent from './_components/MobileLessonDetail/MobileCommonContent'
import { UnsavedChangesGuard, useRequestLeave } from '@/components/common/UnsavedChangesGuard'
import TemplateSelectModal from '../_components/TemplateSelectModal/TemplateSelectModal'
import TemplateChangeModal from './_components/TemplateChangeModal/TemplateChangeModal'
import {
  pageStyle,
  headerStyle,
  footerStyle,
  sectionStyle,
  individualTitleStyle,
  individualHintStyle,
  backButtonStyle,
  headerLeftStyle,
  headerTitleStyle,
  headerButtonGroupStyle,
  autoSaveHintStyle,
  templateChipButtonStyle,
} from './lessonDetail.css'
import useLessonDetail from '@/hooks/useLessonDetail'
import useDisclosure from '@/hooks/useDisclosure'
import { lessonService } from '@/services/lesson'
import { useToastStore } from '@/stores/toastStore'
import AttendanceStartModal from '@/components/attendance/AttendanceStartModal'
import type { LessonItemDetail } from '@/services/lesson'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import { useQueryClient } from '@tanstack/react-query'
import { invalidateLessonLists } from '@/lib/queryKeys'
import { useLessonAttendanceOnDetail } from '@/hooks/lesson/useLessonAttendanceOnDetail'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import { useAttendanceSessionStore } from '@/stores/attendanceSessionStore'

function LessonBackButton({ href }: { href: string }) {
  const requestLeave = useRequestLeave()
  const queryClient = useQueryClient()

  return (
    <button
      type="button"
      onClick={() => {
        invalidateLessonLists(queryClient)
        requestLeave(href)
      }}
      className={backButtonStyle}
    >
      <ArrowLeftIcon width={24} height={24} />
    </button>
  )
}

function savedClockLabel(iso?: string) {
  if (!iso) return null
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return null
  return format(date, 'HH:mm')
}

export default function LessonDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const lessonId = Number(id)
  const router = useRouter()
  const isPhone = useIsPhone()
  const queryClient = useQueryClient()
  const addToast = useToastStore((s) => s.addToast)

  const {
    lesson,
    setLesson,
    error,
    commonValues,
    updateCommonValue,
    students,
    updateStudents,
    flushPendingStudentCellSave,
    alimtalkSendModal,
    openAlimtalkSendModal,
    inputCount,
    isLoading,
    isAutoSaving,
    hasUnsavedChanges,
    autoSaveFailed,
    saveDirtyChanges,
    confirmScheduleEdit,
    scheduleEditOpen,
    acceptScheduleEdit,
    rejectScheduleEdit,
    refetch,
    refetchAfterAttendanceEnd,
    addAdhocItem,
    removeAdhocItem,
    excludeTemplateItem,
    updateLessonItemOrder,
    setItemPartial,
    addStudentsToLesson,
    removeStudentFromLesson,
    addAttendanceOption,
    removeAttendanceOption,
  } = useLessonDetail(lessonId)

  const templateModal = useDisclosure()
  const removeItemConfirmModal = useDisclosure()
  const [removeTarget, setRemoveTarget] = useState<LessonItemDetail | null>(null)
  const [templateChangeBusy, setTemplateChangeBusy] = useState(false)

  const {
    hasAttendanceItem,
    attendanceStartModal,
    handleAttendanceButtonClick,
    attendanceButtonLabel,
    attendanceButtonVariant,
    showAttendanceClock,
  } = useLessonAttendanceOnDetail({
    lessonId,
    lesson,
    error,
    students,
    refetchAfterAttendanceEnd,
  })

  const tour = useTutorial()
  const reopenSeen = useRef(tour.reopenTick)
  const dismissSeen = useRef(tour.dismissTick)
  useEffect(() => {
    if (tour.reopenTick === reopenSeen.current) return
    reopenSeen.current = tour.reopenTick
    if (tour.status !== 'in_progress' || tour.lessonId !== lessonId) return
    if (tour.step === 4) {
      const active = useAttendanceSessionStore.getState().active
      if (active) useAttendanceSessionStore.getState().bumpAttendanceDetail()
      else attendanceStartModal.open()
    }
    if (tour.step === 6) void openAlimtalkSendModal()
  }, [
    attendanceStartModal,
    lessonId,
    openAlimtalkSendModal,
    tour.lessonId,
    tour.reopenTick,
    tour.status,
    tour.step,
  ])
  useEffect(() => {
    if (tour.dismissTick === dismissSeen.current) return
    dismissSeen.current = tour.dismissTick
    attendanceStartModal.close()
    alimtalkSendModal.close()
  }, [alimtalkSendModal, attendanceStartModal, tour.dismissTick])

  const handleResolveTemplateChange = async (action: 'keep' | 'switch') => {
    if (templateChangeBusy) return
    setTemplateChangeBusy(true)
    try {
      await lessonService.resolveTemplateChange(lessonId, action)
      refetch()
    } catch {
      addToast({
        variant: 'error',
        message: action === 'switch' ? '템플릿 전환에 실패했어요.' : '이전 항목 유지에 실패했어요.',
      })
    } finally {
      setTemplateChangeBusy(false)
    }
  }

  const handleTemplateChange = async (templateId?: number) => {
    if (!lesson || !templateId) return
    templateModal.close()
    const saved = await saveDirtyChanges({ silent: true })
    if (!saved) return
    if (!(await confirmScheduleEdit())) return
    try {
      await lessonService.updateLesson(lessonId, {
        template_id: templateId,
      })
      refetch()
    } catch {
      addToast({ variant: 'error', message: '템플릿 변경에 실패했어요.' })
    }
  }

  if (isLoading || !lesson || isPhone == null) return null

  const lessonListHref = `/lesson?date=${format(new Date(lesson.lesson_date), 'yyyy-MM-dd')}`
  const mobileTitle = `${format(new Date(lesson.lesson_date), 'M월 d일 (E)', { locale: ko })} ${lesson.class_name}`

  if (error === 'TEMPLATE_NOT_FOUND' && isPhone) {
    return (
      <>
        <MobileMissingTemplate
          title={mobileTitle}
          onBack={() => {
            invalidateLessonLists(queryClient)
            router.push(lessonListHref)
          }}
          onSelect={templateModal.open}
        />
        <TemplateSelectModal
          isOpen={templateModal.isOpen}
          onClose={templateModal.close}
          onConfirm={handleTemplateChange}
          title="템플릿 선택"
          confirmLabel="선택"
        />
      </>
    )
  }

  if (error === 'TEMPLATE_NOT_FOUND') {
    return (
      <div className={pageStyle}>
        <div className={headerStyle}>
          <div className={headerLeftStyle}>
            <button
              onClick={() => {
                invalidateLessonLists(queryClient)
                router.push(lessonListHref)
              }}
              className={backButtonStyle}
            >
              <ArrowLeftIcon width={24} height={24} />
            </button>
            <Text variant="display" as="h1" className={headerTitleStyle}>
              {format(new Date(lesson.lesson_date), 'M월 d일(E)', { locale: ko })}{' '}
              {lesson.class_name}
            </Text>
          </div>
        </div>
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            minHeight: 'calc(100vh - 300px)',
          }}
        >
          <Text variant="headingMd">템플릿이 삭제됐어요</Text>
          <Text variant="bodyLg" color="gray500">
            다른 템플릿을 선택해주세요
          </Text>
          <Button variant="primary" size="md" onClick={templateModal.open}>
            템플릿 선택
          </Button>
        </div>
        <TemplateSelectModal
          isOpen={templateModal.isOpen}
          onClose={templateModal.close}
          onConfirm={handleTemplateChange}
          title="템플릿 선택"
          confirmLabel="선택"
        />
      </div>
    )
  }

  const commonItems = lesson.items
    .filter((i) => i.is_common && i.item_type === 'TEXT')
    .map((i) => ({
      id: i.id,
      source: i.source ?? 'template',
      label: i.name,
    }))

  const handleRemoveItem = (item: LessonItemDetail) => {
    setRemoveTarget(item)
    removeItemConfirmModal.open()
  }

  const confirmRemoveItem = async () => {
    if (!removeTarget) return
    removeItemConfirmModal.close()
    try {
      if (removeTarget.source === 'adhoc') {
        await removeAdhocItem(removeTarget.id)
      } else {
        await excludeTemplateItem(removeTarget.id)
      }
    } catch {
      addToast({ variant: 'error', message: '항목 제거에 실패했어요.' })
    } finally {
      setRemoveTarget(null)
    }
  }

  const savedClock = savedClockLabel(lesson.updated_at)
  const saveStatusLabel = isAutoSaving
    ? '저장 중…'
    : hasUnsavedChanges
      ? '저장 대기'
      : savedClock
        ? `저장됨 (${savedClock})`
        : null

  const table = (
        <LessonTable
          mobile={isPhone}
          students={students}
          templateItems={lesson.items}
          extraAttendanceOptions={lesson.attendance_extra_options ?? []}
          onChange={updateStudents}
          onCellBlur={flushPendingStudentCellSave}
          onAddItem={addAdhocItem}
          onRemoveColumn={handleRemoveItem}
          onTogglePartial={(item, isPartial) => void setItemPartial(item, isPartial)}
          onAddStudents={addStudentsToLesson}
          onRemoveStudent={removeStudentFromLesson}
          onAddAttendanceOption={(label) => void addAttendanceOption(label)}
          onRemoveAttendanceOption={(optionId, label) =>
            void removeAttendanceOption(optionId, label)
          }
        />
  )

  const modals = (
    <>
      <TemplateChangeModal
        isOpen={Boolean(lesson.template_change?.pending)}
        change={lesson.template_change}
        busy={templateChangeBusy}
        onKeep={() => void handleResolveTemplateChange('keep')}
        onSwitch={() => void handleResolveTemplateChange('switch')}
      />

      <TemplateSelectModal
        isOpen={templateModal.isOpen}
        onClose={templateModal.close}
        onConfirm={handleTemplateChange}
        currentTemplateId={lesson.template_id}
        title="템플릿 변경"
        confirmLabel="변경하기"
        lessonItems={lesson.items}
        commonValues={commonValues}
        students={students}
      />

      <ConfirmModal
        isOpen={scheduleEditOpen}
        onClose={rejectScheduleEdit}
        onConfirm={acceptScheduleEdit}
        title="수정하면 예약이 취소돼요"
        descriptions={[
          '수업 내용을 바꾸면 예약 발송이 취소됩니다.',
          '다시 예약할 수 있어요.',
        ]}
        confirmLabel="수정하기"
        cancelLabel="취소"
        confirmVariant="danger"
      />

      <AlimtalkSendModal
        isOpen={alimtalkSendModal.isOpen}
        onClose={alimtalkSendModal.close}
        lessonId={lessonId}
        lesson={lesson}
        commonValues={commonValues}
        students={students}
        sendSchedule={lesson.send_schedule ?? null}
        onSendScheduleChange={(patch) => {
          setLesson((prev) => (prev ? { ...prev, ...patch } : prev))
        }}
        onSaveMessageOrder={updateLessonItemOrder}
      />

      <AttendanceStartModal
        isOpen={attendanceStartModal.isOpen}
        onClose={attendanceStartModal.close}
        lessonRecordId={lessonId}
        className={lesson.class_name}
        students={students.map((s) => ({
          id: s.id,
          name: s.name,
          phone: s.phone,
          locked: s.locked,
        }))}
      />

      <ConfirmModal
        isOpen={removeItemConfirmModal.isOpen}
        onClose={() => {
          removeItemConfirmModal.close()
          setRemoveTarget(null)
        }}
        onConfirm={() => void confirmRemoveItem()}
        title="이 수업에서 항목을 제거할까요?"
        descriptions={[
          removeTarget?.source === 'adhoc'
            ? '추가한 항목과 입력값이 삭제돼요.'
            : '템플릿은 그대로이고, 이 수업 화면에서만 숨겨져요.',
        ]}
        confirmLabel="제거"
        confirmVariant="danger"
      />
    </>
  )

  return (
    <UnsavedChangesGuard
      dirty={autoSaveFailed}
      appearance="leave"
      title="저장하지 않고 나갈까요?"
      descriptions={[
        '방금 입력한 내용이 저장되기 전이에요.',
        '지금 나가면 이 내용이 사라질 수 있어요.',
      ]}
      cancelLabel="나가기"
      confirmLabel="저장하고 나가기"
      onSave={() => saveDirtyChanges()}
    >
    {isPhone ? (
    <MobileLessonDetail
      title={mobileTitle}
      backHref={lessonListHref}
      saveStatus={!isAutoSaving && !hasUnsavedChanges && savedClock ? `${savedClock} 저장됨` : saveStatusLabel}
      templateName={lesson.template_name ?? ''}
      onTemplate={templateModal.open}
      attendance={
        hasAttendanceItem
          ? { label: attendanceButtonLabel, clock: showAttendanceClock, onClick: handleAttendanceButtonClick }
          : null
      }
      inputCount={inputCount}
      total={students.length}
      hasUnsavedChanges={hasUnsavedChanges}
      onSave={() => saveDirtyChanges()}
      onSend={() => void openAlimtalkSendModal()}
    >
      <MobileCommonContent
        lessonId={lessonId}
        items={commonItems}
        values={commonValues}
        onChange={updateCommonValue}
        onAdd={async (name, value) => {
          const createdId = await addAdhocItem({ name, is_common: true })
          if (createdId == null) return false
          if (value.trim()) updateCommonValue(itemRef('adhoc', createdId), value)
          return true
        }}
        onRemove={(item) =>
          handleRemoveItem({
            id: item.id,
            source: item.source,
            name: item.label,
            item_type: 'TEXT',
            is_common: true,
            include_in_message: false,
            sort_order: 0,
          })
        }
      />
      {table}
      {modals}
    </MobileLessonDetail>
    ) : (
    <div className={pageStyle}>
      <div className={headerStyle}>
        <div className={headerLeftStyle}>
          <LessonBackButton href={lessonListHref} />
          <Text variant="display" as="h1" className={headerTitleStyle}>
            {format(new Date(lesson.lesson_date), 'M월 d일(E)', { locale: ko })} {lesson.class_name}
          </Text>
        </div>
        <div className={headerButtonGroupStyle}>
          {saveStatusLabel ? (
            <span className={autoSaveHintStyle}>{saveStatusLabel}</span>
          ) : null}
          <button type="button" onClick={templateModal.open} className={templateChipButtonStyle}>
            {lesson.template_name}
            <ChevronDownIcon width={16} height={16} />
          </button>
          {hasAttendanceItem && (
            <Button
              variant={attendanceButtonVariant}
              size="sm"
              leftIcon={
                showAttendanceClock ? <ClockStopwatchIcon width={20} height={20} /> : undefined
              }
              onClick={handleAttendanceButtonClick}
              data-tour="attendance-open"
            >
              {attendanceButtonLabel}
            </Button>
          )}
          <LessonSaveButton
            hasUnsavedChanges={hasUnsavedChanges}
            onSave={() => saveDirtyChanges()}
          />
        </div>
      </div>

      <div className={sectionStyle}>
        <LessonSectionHeading title="공통 내용" />
        <CommonContent
          lessonId={lessonId}
          items={commonItems}
          values={commonValues}
          onChange={updateCommonValue}
          onAddCommon={(name) => addAdhocItem({ name, is_common: true })}
          onRemoveItem={(item) =>
            handleRemoveItem({
              id: item.id,
              source: item.source,
              name: item.label,
              item_type: 'TEXT',
              is_common: true,
              include_in_message: false,
              sort_order: 0,
            })
          }
        />
      </div>

      <div className={sectionStyle}>
        <div className={individualTitleStyle}>
          <LessonSectionHeading title="개별 내용" />
          <Text variant="labelSm" color="gray500" as="p" className={individualHintStyle}>
            미입력시 알림톡 내용에서 공란으로 표시돼요.
          </Text>
        </div>
        {table}
      </div>

      <div className={footerStyle}>
        <ProgressBar current={inputCount} total={students.length} />
        <Button
          variant="primary"
          size="form"
          leftIcon={<MessageIcon width={20} height={20} />}
          onClick={() => void openAlimtalkSendModal()}
          data-tour="alimtalk-open"
        >
          알림톡 보내기
        </Button>
      </div>

      {modals}
    </div>
    )}
    </UnsavedChangesGuard>
  )
}
