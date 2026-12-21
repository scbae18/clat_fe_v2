'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { format, isSameDay } from 'date-fns'
import DateCard, { type DateStatus } from '../DateCard/DateCard'
import {
  dateGridStyle,
  incomingSlideStyle,
  outgoingSlideStyle,
  viewportStyle,
} from './LessonWeekStrip.css'

export const WEEK_SLIDE_DURATION_S = 0.2
export const WEEK_SLIDE_EASE = 'easeOut' as const

export interface WeekDayItem {
  date: number
  day: string
  fullDate: Date
  status: DateStatus
}

interface LessonWeekStripProps {
  weekKey: string
  days: WeekDayItem[]
  selectedDate: Date
  outgoingDays: WeekDayItem[] | null
  outgoingSelectedDate: Date | null
  direction: -1 | 1
  onSelect: (date: Date) => void
  onSlideComplete: () => void
}

function WeekGrid({
  days,
  selectedDate,
  interactive,
  onSelect,
}: {
  days: WeekDayItem[]
  selectedDate: Date
  interactive: boolean
  onSelect: (date: Date) => void
}) {
  const today = new Date()

  return (
    <div className={dateGridStyle}>
      {days.map((item) => (
        <DateCard
          key={format(item.fullDate, 'yyyy-MM-dd')}
          day={item.day}
          date={item.date}
          status={item.status}
          isSelected={isSameDay(item.fullDate, selectedDate)}
          dataTour={interactive && isSameDay(item.fullDate, today) ? 'lesson-today' : undefined}
          onClick={() => {
            if (interactive) onSelect(item.fullDate)
          }}
        />
      ))}
    </div>
  )
}

export default function LessonWeekStrip({
  weekKey,
  days,
  selectedDate,
  outgoingDays,
  outgoingSelectedDate,
  direction,
  onSelect,
  onSlideComplete,
}: LessonWeekStripProps) {
  const reduceMotion = useReducedMotion()
  const isSliding = outgoingDays != null && outgoingSelectedDate != null && !reduceMotion
  const incomingFromX = direction > 0 ? '100%' : '-100%'
  const outgoingToX = direction > 0 ? '-100%' : '100%'

  return (
    <div className={viewportStyle}>
      {isSliding ? (
        <motion.div
          className={outgoingSlideStyle}
          initial={{ x: 0 }}
          animate={{ x: outgoingToX }}
          transition={{ duration: WEEK_SLIDE_DURATION_S, ease: WEEK_SLIDE_EASE }}
        >
          <WeekGrid
            days={outgoingDays}
            selectedDate={outgoingSelectedDate}
            interactive={false}
            onSelect={onSelect}
          />
        </motion.div>
      ) : null}
      <motion.div
        key={weekKey}
        className={incomingSlideStyle}
        initial={isSliding ? { x: incomingFromX } : false}
        animate={{ x: 0 }}
        transition={{ duration: WEEK_SLIDE_DURATION_S, ease: WEEK_SLIDE_EASE }}
        onAnimationComplete={() => {
          if (isSliding) onSlideComplete()
        }}
      >
        <WeekGrid days={days} selectedDate={selectedDate} interactive onSelect={onSelect} />
      </motion.div>
    </div>
  )
}
