import { useRouter } from 'next/navigation'
import Text from '@/components/common/Text'
import Chip from '@/components/common/Chip'
import CalendarIcon from '@/assets/icons/icon-calendar.svg'
import UsersIcon from '@/assets/icons/icon-users.svg'
import {
  cardRecipe,
  fadedStyle,
  endedAcademyChipStyle,
  endedBadgeStyle,
  headerStyle,
  chipGroupStyle,
  cardTitleStyle,
  dateStyle,
  infoGroupStyle,
  infoRowStyle,
} from './ClassCard.css'

interface ClassCardProps {
  id: number
  academyName: string
  name: string
  schedule: string
  studentCount: number
  isEnded?: boolean
  startDate?: string
  endDate?: string
  tourAnchor?: string
}

export default function ClassCard({
  id,
  academyName,
  name,
  schedule,
  studentCount,
  isEnded,
  startDate,
  endDate,
  tourAnchor,
}: ClassCardProps) {
  const router = useRouter()

  const body = (
    <>
      <div className={cardTitleStyle} title={name}>
        {name}
      </div>
      <div className={infoGroupStyle}>
        {schedule ? (
          <div className={infoRowStyle}>
            <CalendarIcon width={16} height={16} />
            {schedule}
          </div>
        ) : null}
        <div className={infoRowStyle}>
          <UsersIcon width={16} height={16} />
          {studentCount}명
        </div>
      </div>
    </>
  )

  return (
    <div
      className={cardRecipe({ ended: Boolean(isEnded) })}
      data-tour={tourAnchor}
      onClick={() => router.push(`/management/${id}`)}
    >
      <div className={headerStyle}>
        <div className={chipGroupStyle}>
          <Chip
            variant="default"
            label={academyName}
            className={isEnded ? endedAcademyChipStyle : undefined}
          />
          {isEnded && <Chip variant="ended" label="종료" className={endedBadgeStyle} />}
        </div>
        {isEnded && startDate && endDate && (
          <span className={dateStyle}>{startDate} – {endDate}</span>
        )}
      </div>
      {isEnded ? <div className={fadedStyle}>{body}</div> : body}
    </div>
  )
}