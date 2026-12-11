'use client'

import { usePathname, useRouter } from 'next/navigation'
import { colors } from '@/styles/tokens/colors'
import Modal from '@/components/common/Modal'
import Button from '@/components/common/Button'
import {
  rootStyle,
  iconWrapStyle,
  titleStyle,
  summaryRowStyle,
  summaryCardStyle,
  summaryInnerStyle,
  summaryLabelPrimaryStyle,
  summaryLabelMutedStyle,
  summaryValuePrimaryStyle,
  summaryValueMutedStyle,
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
      <circle cx="30" cy="30" r="30" fill={colors.primary500} />
      <path d="M17 31L26 40L43 23" stroke={colors.white} strokeWidth="5" strokeLinecap="round" />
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
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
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
          <div className={summaryCardStyle}>
            <div className={summaryInnerStyle}>
              <p className={summaryLabelPrimaryStyle}>{'\uCD9C\uC11D'}</p>
              <p className={summaryValuePrimaryStyle}>{presentCount}</p>
            </div>
          </div>
          <div className={summaryCardStyle}>
            <div className={summaryInnerStyle}>
              <p className={summaryLabelMutedStyle}>{'\uC9C0\uAC01'}</p>
              <p className={summaryValueMutedStyle}>{lateCount}</p>
            </div>
          </div>
          <div className={summaryCardStyle}>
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
