import Text from '@/components/common/Text'
import Button from '@/components/common/Button'
import Chip from '@/components/common/Chip'
import TrashIcon from '@/assets/icons/icon-lesson-trash.svg'
import {
  cardStyle,
  chipGroupStyle,
  cardTitleStyle,
  deleteButtonStyle,
  progressWrapperStyle,
  progressLabelStyle,
  progressTrackStyle,
  progressBarStyle,
} from './LessonCard.css'

const ACTION_LABEL = {
  start: '입력하기',
  continue: '이어서 입력',
  edit: '수정하기',
} as const

interface LessonCardProps {
  academyName: string
  templateName: string
  className: string
  progress: number
  totalStudents: number
  inputCount: number
  /** start: 아직 기록 없음. continue: 입력 중. edit: 입력 완료. */
  action: 'start' | 'continue' | 'edit'
  alimtalkSent?: boolean
  alimtalkDeliveryMode?: 'mock' | 'live' | null
  onClick: () => void
  onDelete?: () => void
  tourAnchor?: string
}

export default function LessonCard({
  academyName,
  templateName,
  className,
  progress,
  totalStudents,
  inputCount,
  action,
  alimtalkSent = false,
  alimtalkDeliveryMode = null,
  onClick,
  onDelete,
  tourAnchor,
}: LessonCardProps) {
  const alimtalkLabel =
    alimtalkDeliveryMode === 'mock' ? '알림톡 발송 완료 (모의)' : '알림톡 발송 완료'

  return (
    <div className={cardStyle}>
      {onDelete ? (
        <button
          type="button"
          className={deleteButtonStyle}
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
          aria-label="수업 데이터 삭제"
        >
          <TrashIcon width={24} height={24} />
        </button>
      ) : null}
      <div className={chipGroupStyle}>
        <Chip label={academyName} />
        {templateName && <Chip variant="active" label={templateName} />}
        {alimtalkSent && <Chip variant="done" label={alimtalkLabel} />}
      </div>
      <div className={cardTitleStyle} title={className}>
        {className}
      </div>
      <div className={progressWrapperStyle}>
        <div className={progressLabelStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Text variant="titleSm" color="gray500">
              진행률
            </Text>
            <Text variant="titleSm" color="primary500">
              {Math.round(progress)}%
            </Text>
          </div>
          <Text variant="titleSm" color="gray500">
            {inputCount} / {totalStudents}명 입력
          </Text>
        </div>
        <div className={progressTrackStyle}>
          <div className={progressBarStyle} style={{ width: `${progress}%` }} />
        </div>
      </div>
      <Button
        variant={action === 'start' ? 'primary' : 'secondary'}
        size="form"
        fullWidth
        onClick={onClick}
        data-tour={tourAnchor}
      >
        {ACTION_LABEL[action]}
      </Button>
    </div>
  )
}
