'use client'

import { usePathname, useRouter } from 'next/navigation'
import { colors } from '@/styles/tokens/colors'
import Modal from '@/components/common/Modal'
import Button from '@/components/common/Button'
import { MobileDialog } from '@/components/mobile/MobileUi'
import { useIsPhone } from '@/hooks/useIsPhone'
import * as mobile from './MobileAttendance.css'
import {
  rootStyle,
  iconWrapStyle,
  circleStyle,
  checkStyle,
  titleStyle,
  summaryRowStyle,
  summaryCardStyle,
  summaryCardDelay0Style,
  summaryCardDelay1Style,
  summaryCardDelay2Style,
  summaryInnerStyle,
  summaryLabelPrimaryStyle,
  summaryLabelMutedStyle,
  summaryValuePrimaryStyle,
  summaryValueMutedStyle,
  dialogEnterStyle,
} from './AttendanceEndedModal.css'

type Props = {
  isOpen: boolean
  onClose: () => void
  lessonRecordId: number
  presentCount: number
  lateCount: number
  absentCount: number
}

function CheckIcon() {
  return (
    <svg
      className={iconWrapStyle}
      width="60"
      height="60"
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle className={circleStyle} cx="30" cy="30" r="30" fill={colors.primary500} />
      <path
        className={checkStyle}
        d="M17 31L26 40L43 23"
        pathLength={1}
        stroke={colors.white}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function AttendanceEndedModal({
  isOpen,
  onClose,
  lessonRecordId,
  presentCount,
  lateCount,
  absentCount,
}: Props) {
  const router = useRouter()
  const pathname = usePathname()
  const lessonPath = `/lesson/${lessonRecordId}`
  const isPhone = useIsPhone()
  if (isPhone) {
    const counts = [
      { label: '출석', value: presentCount, tone: 'success' },
      { label: '지각', value: lateCount, tone: 'warning' },
      { label: '결석', value: absentCount, tone: 'error' },
    ]
    return (
      <MobileDialog
        open={isOpen}
        centered
        onClose={onClose}
        title="출결이 종료됐어요"
        cancelLabel={null}
        confirmLabel="수업 입력하기"
        tour="attendance-ended-lesson"
        onConfirm={() => {
          onClose()
          if (pathname !== lessonPath) router.push(lessonPath)
        }}
      >
        <div className={mobile.counts}>
          {counts.map((item) => (
            <div key={item.label} className={mobile.count}>
              {item.label}
              <span className={mobile.big} data-tone={item.tone}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </MobileDialog>
    )
  }
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      dialogClassName={dialogEnterStyle}
      footer={
        <Button
          type="button"
          variant="primary"
          size="lg"
          fullWidth
          data-tour="attendance-ended-lesson"
          onClick={() => {
            onClose()
            if (pathname !== lessonPath) router.push(lessonPath)
          }}
        >
          수업 입력하기
        </Button>
      }
    >
      <div className={rootStyle}>
        <CheckIcon />
        <h2 className={titleStyle}>{'\uCD9C\uACB0\uC774 \uC885\uB8CC\uB410\uC5B4\uC694'}</h2>

        <div className={summaryRowStyle}>
          <div className={`${summaryCardStyle} ${summaryCardDelay0Style}`}>
            <div className={summaryInnerStyle}>
              <p className={summaryLabelPrimaryStyle}>{'\uCD9C\uC11D'}</p>
              <p className={summaryValuePrimaryStyle}>{presentCount}</p>
            </div>
          </div>
          <div className={`${summaryCardStyle} ${summaryCardDelay1Style}`}>
            <div className={summaryInnerStyle}>
              <p className={summaryLabelMutedStyle}>{'\uC9C0\uAC01'}</p>
              <p className={summaryValueMutedStyle}>{lateCount}</p>
            </div>
          </div>
          <div className={`${summaryCardStyle} ${summaryCardDelay2Style}`}>
            <div className={summaryInnerStyle}>
              <p className={summaryLabelMutedStyle}>{'\uACB0\uC11D'}</p>
              <p className={summaryValueMutedStyle}>{absentCount}</p>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  )
}
