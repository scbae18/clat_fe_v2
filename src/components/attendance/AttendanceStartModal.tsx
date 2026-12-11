'use client'

import { useState } from 'react'
import Modal from '@/components/common/Modal'
import {
  rootStyle,
  introStyle,
  copyStyle,
  timerIconWrapStyle,
  titleStyle,
  subtitleStyle,
  fieldStyle,
  sectionLabelStyle,
  chipRowStyle,
  chipStyle,
  chipSelectedStyle,
  directInputStyle,
  infoBoxStyle,
  infoLineStyle,
  unreachableBoxStyle,
  unreachableTitleStyle,
  unreachableNamesStyle,
  actionsRowStyle,
  actionButtonStyle,
  cancelBtnStyle,
  primaryBtnStyle,
} from './AttendanceStartModal.css'
import TimerIllustration from './icons/TimerIllustration'
import {
  useStartAttendanceSession,
  type AttendanceStudentRef,
} from '@/hooks/attendance/useStartAttendanceSession'
import { splitAttendanceRecipients } from '@/lib/attendanceReach'

const PRESETS = [5, 10, 15, 20] as const

const MSG = {
  title: '출결을 시작할까요?',
  subtitleTail: '명에게 알림톡이 발송되고 출결이 시작돼요.',
  limit: '제한 시간',
  min: '분',
  direct: '직접 입력',
  directPh: '분 단위 숫자',
  li1: '시작 10분 안에 넣으면 출석, 그 뒤부터 제한 시간이 끝날 때까지 넣으면 지각이 돼요. 출석으로 적어 둔 학생이 한 번도 안 넣으면 결석이 되고, 지각·결석·추가 출결로 적어 둔 값은 안 넣으면 그대로예요.',
  li2: '출결이 끝난 뒤에도 수업 입력 표에서 직접 바꿀 수 있어요.',
  cancel: '취소',
  startBtn: '출결 시작',
} as const

export type { AttendanceStudentRef }

export interface AttendanceStartModalProps {
  isOpen: boolean
  onClose: () => void
  lessonRecordId: number
  className: string
  students?: AttendanceStudentRef[]
}

export default function AttendanceStartModal({
  isOpen,
  onClose,
  lessonRecordId,
  className,
  students = [],
}: AttendanceStartModalProps) {
  const [preset, setPreset] = useState<number | 'direct'>(15)
  const [directVal, setDirectVal] = useState('')

  const resetAndClose = () => {
    setPreset(15)
    setDirectVal('')
    onClose()
  }

  const { start, submitting } = useStartAttendanceSession({
    lessonRecordId,
    className,
    students,
    onStarted: resetAndClose,
  })

  const effectiveMinutes =
    preset === 'direct' ? Math.max(1, Math.floor(Number(directVal)) || 1) : preset
  const { reachable, unreachable } = splitAttendanceRecipients(students)
  const rosterCount = reachable.length + unreachable.length
  const subtitle =
    unreachable.length > 0
      ? `${className} ${rosterCount}명 중 ${reachable.length}명에게 알림톡이 발송되고 출결이 시작돼요.`
      : `${className} ${reachable.length}${MSG.subtitleTail}`

  return (
    <Modal
      isOpen={isOpen}
      onClose={resetAndClose}
      size="prompt"
      footer={
        <div className={actionsRowStyle}>
          <button
            type="button"
            className={`${actionButtonStyle} ${cancelBtnStyle}`}
            onClick={resetAndClose}
            disabled={submitting}
          >
            {MSG.cancel}
          </button>
          <button
            type="button"
            className={`${actionButtonStyle} ${primaryBtnStyle}`}
            onClick={() => void start(effectiveMinutes)}
            disabled={submitting}
            data-tour="attendance-start"
          >
            {MSG.startBtn} · {effectiveMinutes}
            {MSG.min}
          </button>
        </div>
      }
    >
      <div className={rootStyle}>
        <div className={introStyle}>
          <div className={timerIconWrapStyle}>
            <TimerIllustration />
          </div>
          <div className={copyStyle}>
            <h2 className={titleStyle}>{MSG.title}</h2>
            <p className={subtitleStyle}>{subtitle}</p>
            {unreachable.length > 0 ? (
              <div className={unreachableBoxStyle}>
                <p className={unreachableTitleStyle}>
                  알림톡을 받을 수 없는 학생 {unreachable.length}명
                </p>
                <p className={unreachableNamesStyle}>
                  {unreachable.map((student) => student.name).filter(Boolean).join(', ')}
                </p>
              </div>
            ) : null}
          </div>
        </div>

        <div className={fieldStyle}>
          <p className={sectionLabelStyle}>{MSG.limit}</p>
          <div className={chipRowStyle}>
            {PRESETS.map((m) => (
              <button
                key={m}
                type="button"
                className={`${chipStyle}${preset === m ? ` ${chipSelectedStyle}` : ''}`}
                onClick={() => setPreset(m)}
              >
                {m}
                {MSG.min}
              </button>
            ))}
            <button
              type="button"
              className={`${chipStyle}${preset === 'direct' ? ` ${chipSelectedStyle}` : ''}`}
              onClick={() => setPreset('direct')}
            >
              {MSG.direct}
            </button>
          </div>
          {preset === 'direct' && (
            <input
              className={directInputStyle}
              type="number"
              min={1}
              placeholder={MSG.directPh}
              value={directVal}
              onChange={(e) => setDirectVal(e.target.value)}
            />
          )}
          <div className={infoBoxStyle}>
            <p className={infoLineStyle}>{MSG.li1}</p>
            <p className={infoLineStyle}>{MSG.li2}</p>
          </div>
        </div>
      </div>
    </Modal>
  )
}
