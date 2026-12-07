'use client'

import Link from 'next/link'
import { addDays, format, startOfWeek } from 'date-fns'
import { useLessonList } from '@/hooks/lesson/useLessonList'
import * as styles from './HomeWeekBoard.css'

const DAYS = ['월', '화', '수', '목', '금', '토', '일']

export default function HomeWeekBoard() {
  const today = new Date()
  const list = useLessonList(today, today)
  const weekStart = startOfWeek(today, { weekStartsOn: 1 })

  return (
    <section className={styles.card} aria-label="이번 주 수업">
      <h2 className={styles.title}>이번 주 수업</h2>
      <div className={styles.days}>
        {DAYS.map((label, index) => {
          const date = addDays(weekStart, index)
          const key = format(date, 'yyyy-MM-dd')
          const lessons = list.weekLessons[key] ?? []
          const isToday = key === format(today, 'yyyy-MM-dd')
          return (
            <div key={key} className={styles.day} data-today={isToday ? 'true' : 'false'}>
              <div className={styles.dayHead}>
                <span className={styles.date}>{date.getDate()}</span>
                <span className={styles.weekday}>{label}</span>
              </div>
              <div className={styles.chips}>
                {lessons.map((lesson) => {
                  const href = lesson.lesson_record_id
                    ? `/lesson/${lesson.lesson_record_id}`
                    : `/lesson/new?class_id=${lesson.class_id}&date=${key}&is_adhoc=false`
                  return (
                    <Link
                      key={`${lesson.class_id}-${lesson.lesson_record_id ?? 'new'}-${lesson.is_adhoc}`}
                      href={href}
                      className={styles.chip}
                    >
                      {lesson.class_name}
                    </Link>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
