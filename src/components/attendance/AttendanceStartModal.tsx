'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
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
  notifyRowStyle,
  notifyCheckboxStyle,
  notifyLabelStyle,
  unreachableBoxStyle,
  unreachableTitleStyle,
  unreachableNamesStyle,
  actionsRowStyle,
  actionButtonStyle,
  cancelBtnStyle,
  primaryBtnStyle,
  methodRowStyle,
  methodCardStyle,
  methodCardSelectedStyle,
  methodTopStyle,
  methodSpacerStyle,
  methodTitleStyle,
  methodTitleSelectedStyle,
  methodDescStyle,
  methodIconStyle,
  radioIconStyle,
} from './AttendanceStartModal.css'
import TimerIllustration from './icons/TimerIllustration'
import { useIsPhone } from '@/hooks/useIsPhone'
import { MobileActions, MobileButton, MobileSheet } from '@/components/mobile/MobileUi'
import { MobileCheck, MobileChip, MobileChoiceCard, MobileNotice } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import * as mobile from './MobileAttendance.css'
import PhoneIcon from '@/assets/icons/attendance/icon-phone.svg'
import MonitorIcon from '@/assets/icons/attendance/icon-monitor.svg'
import RadioOnIcon from '@/assets/icons/attendance/radio-on.svg'
import RadioOffIcon from '@/assets/icons/attendance/radio-off.svg'
import {
  useStartAttendanceSession,
  type AttendanceStudentRef,
} from '@/hooks/attendance/useStartAttendanceSession'
import { splitAttendanceRecipients } from '@/lib/attendanceReach'
import { attendanceService, type AttendanceMethod } from '@/services/attendance'

const PRESETS = [5, 10, 15, 20] as const

const MSG = {
  title: '출결을 시작할까요?',
  method: '출결 방식',
  phoneTitle: '학생 휴대폰',
  phoneDesc1: '알림톡 링크를 열어',
  phoneDesc2: '각자 출결 코드를 입력해요',
  sharedTitle: '공용 화면',
  sharedDesc1: '이 컴퓨터에 띄운 화면에서',
  sharedDesc2: '전화번호 끝자리를 눌러요',
  sharedSubtitle: '출결을 시작하면 이 컴퓨터에 출석 화면이 바로 떠요. 알림톡은 보내지 않아요.',
  limit: '제한 시간',
  min: '분',
  direct: '직접 입력',
  directPh: '분 단위 숫자',
  li1: '시간이 지나면 확인하지 않은 학생은 자동으로 결석 처리돼요.',
  liPhone: '출결이 끝난 뒤에도 수업 입력 표에서 직접 바꿀 수 있어요.',
  liShared: "출석 화면은 '출석 화면 닫기'를 누르거나 시간이 끝나면 닫혀요.",
  notifyParent: '학생 출결시, 학부모에게 알림톡을 발송할까요',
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
  const router = useRouter()
  const isPhone = useIsPhone()
  const [preset, setPreset] = useState<number | 'direct'>(15)
  const [directVal, setDirectVal] = useState('')
  const [method, setMethod] = useState<AttendanceMethod>('PHONE')
  const [notifyParent, setNotifyParent] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    let cancelled = false
    setNotifyParent(false)
    void attendanceService
      .getParentNotifyDefault()
      .then((checked) => {
        if (!cancelled) setNotifyParent(checked)
      })
      .catch(() => {
        if (!cancelled) setNotifyParent(false)
      })
    return () => {
      cancelled = true
    }
  }, [isOpen])

  const resetAndClose = () => {
    setPreset(15)
    setDirectVal('')
    setMethod('PHONE')
    setNotifyParent(false)
    onClose()
  }

  const { start, submitting } = useStartAttendanceSession({
    lessonRecordId,
    className,
    students,
    onStarted: (startedMethod, sessionId) => {
      resetAndClose()
      if (startedMethod === 'SHARED') {
        router.push(`/attendance/kiosk/${sessionId}`)
      }
    },
  })

  const effectiveMinutes =
    preset === 'direct' ? Math.max(1, Math.floor(Number(directVal)) || 1) : preset
  const { reachable, unreachable } = splitAttendanceRecipients(students)
  const rosterCount = reachable.length + unreachable.length
  const subtitle =
    method === 'SHARED'
      ? MSG.sharedSubtitle
      : `${className} ${rosterCount}명 중 ${reachable.length}명에게 알림톡이 발송되고 출결이 시작돼요.`
  const unreachableTitle =
    method === 'SHARED'
      ? `전화번호가 등록되지 않은 학생 ${unreachable.length}명`
      : `알림톡을 받을 수 없는 학생 ${unreachable.length}명`

  if (isPhone) {
    return (
      <MobileSheet
        open={isOpen}
        onClose={resetAndClose}
        label={MSG.title}
        title={MSG.title}
        hideClose
        subtitle={method === 'SHARED' ? MSG.sharedSubtitle : `${className} ${reachable.length}명에게 알림톡이 가고 출결이 시작돼요.`}
        footer={
          <MobileActions>
            <MobileButton tone="gray" disabled={submitting} onClick={resetAndClose}>
              {MSG.cancel}
            </MobileButton>
            <MobileButton
              disabled={submitting}
              tour="attendance-start"
              onClick={() => void start(effectiveMinutes, method, notifyParent)}
            >
              {`${MSG.startBtn}, ${effectiveMinutes}${MSG.min}`}
            </MobileButton>
          </MobileActions>
        }
      >
        {unreachable.length > 0 ? (
          <MobileNotice title={unreachableTitle}>
            {`${unreachable.map((student) => student.name).filter(Boolean).join(', ')} (학생 번호 없음)`}
          </MobileNotice>
        ) : null}
        <div className={kit.group}>
          <p className={kit.groupLabel}>{MSG.method}</p>
          <div className={kit.cardGrid} role="radiogroup" aria-label={MSG.method}>
            <MobileChoiceCard
              on={method === 'PHONE'}
              title={MSG.phoneTitle}
              text={`${MSG.phoneDesc1} ${MSG.phoneDesc2}`}
              onSelect={() => setMethod('PHONE')}
            />
            <MobileChoiceCard
              on={method === 'SHARED'}
              title={MSG.sharedTitle}
              text={`${MSG.sharedDesc1} ${MSG.sharedDesc2}`}
              onSelect={() => setMethod('SHARED')}
            />
          </div>
        </div>
        <div className={mobile.timeGroup}>
          <div className={kit.group}>
            <p className={kit.groupLabel}>{MSG.limit}</p>
            <div className={mobile.timeChips}>
              {PRESETS.map((minutes) => (
                <MobileChip key={minutes} large on={preset === minutes} onClick={() => setPreset(minutes)}>
                  {`${minutes}${MSG.min}`}
                </MobileChip>
              ))}
              <MobileChip large on={preset === 'direct'} onClick={() => setPreset('direct')}>
                {MSG.direct}
              </MobileChip>
            </div>
            {preset === 'direct' ? (
              <input
                className={kit.input}
                data-size="sm"
                type="number"
                inputMode="numeric"
                min={1}
                placeholder={MSG.directPh}
                aria-label="제한 시간 직접 입력"
                value={directVal}
                onChange={(e) => setDirectVal(e.target.value)}
              />
            ) : null}
          </div>
          <p className={mobile.note}>{`${MSG.li1}\n${method === 'SHARED' ? MSG.liShared : MSG.liPhone}`}</p>
        </div>
        <button
          type="button"
          role="checkbox"
          aria-checked={notifyParent}
          className={mobile.notify}
          onClick={() => setNotifyParent((checked) => !checked)}
        >
          <MobileCheck on={notifyParent} />
          {MSG.notifyParent}
        </button>
      </MobileSheet>
    )
  }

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
            onClick={() => void start(effectiveMinutes, method, notifyParent)}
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
                <p className={unreachableTitleStyle}>{unreachableTitle}</p>
                <p className={unreachableNamesStyle}>
                  {unreachable.map((student) => student.name).filter(Boolean).join(', ')}
                </p>
              </div>
            ) : null}
          </div>
        </div>

        <div className={fieldStyle}>
          <p className={sectionLabelStyle}>{MSG.method}</p>
          <div className={methodRowStyle}>
            <button
              type="button"
              className={`${methodCardStyle}${method === 'PHONE' ? ` ${methodCardSelectedStyle}` : ''}`}
              onClick={() => setMethod('PHONE')}
            >
              <div className={methodTopStyle}>
                <PhoneIcon className={methodIconStyle} />
                <span className={methodSpacerStyle} />
                {method === 'PHONE' ? (
                  <RadioOnIcon className={radioIconStyle} />
                ) : (
                  <RadioOffIcon className={radioIconStyle} />
                )}
              </div>
              <div>
                <p className={`${methodTitleStyle}${method === 'PHONE' ? ` ${methodTitleSelectedStyle}` : ''}`}>
                  {MSG.phoneTitle}
                </p>
                <p className={methodDescStyle}>
                  {MSG.phoneDesc1}
                  <br />
                  {MSG.phoneDesc2}
                </p>
              </div>
            </button>
            <button
              type="button"
              className={`${methodCardStyle}${method === 'SHARED' ? ` ${methodCardSelectedStyle}` : ''}`}
              onClick={() => setMethod('SHARED')}
            >
              <div className={methodTopStyle}>
                <MonitorIcon className={methodIconStyle} />
                <span className={methodSpacerStyle} />
                {method === 'SHARED' ? (
                  <RadioOnIcon className={radioIconStyle} />
                ) : (
                  <RadioOffIcon className={radioIconStyle} />
                )}
              </div>
              <div>
                <p className={`${methodTitleStyle}${method === 'SHARED' ? ` ${methodTitleSelectedStyle}` : ''}`}>
                  {MSG.sharedTitle}
                </p>
                <p className={methodDescStyle}>
                  {MSG.sharedDesc1}
                  <br />
                  {MSG.sharedDesc2}
                </p>
              </div>
            </button>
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
            <p className={infoLineStyle}>{method === 'SHARED' ? MSG.liShared : MSG.liPhone}</p>
          </div>
          <label className={notifyRowStyle}>
            <input
              type="checkbox"
              className={notifyCheckboxStyle}
              checked={notifyParent}
              onChange={(e) => setNotifyParent(e.target.checked)}
            />
            <span className={notifyLabelStyle}>{MSG.notifyParent}</span>
          </label>
        </div>
      </div>
    </Modal>
  )
}
