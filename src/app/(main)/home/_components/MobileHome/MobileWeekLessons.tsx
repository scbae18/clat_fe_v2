'use client'

import Link from 'next/link'
import { useState } from 'react'
import { addDays, format, startOfWeek } from 'date-fns'
import { useLessonList } from '@/hooks/lesson/useLessonList'
import * as styles from './MobileHome.css'

const DAYS = ['월', '화', '수', '목', '금', '토', '일']

export default function MobileWeekLessons() {
  const [today] = useState(() => new Date())
  const list = useLessonList(today, today)
  const weekStart = startOfWeek(today, { weekStartsOn: 1 })
  const todayKey = format(today, 'yyyy-MM-dd')

  const days = DAYS.map((label, index) => {
    const date = addDays(weekStart, index)
    const key = format(date, 'yyyy-MM-dd')
    return { label, index, date, key, lessons: list.weekLessons[key] ?? [], isToday: key === todayKey }
  }).filter((day) => day.index < 5 || day.isToday || day.lessons.length > 0)

  return (
    <section className={styles.weekCard} aria-label="이번 주 수업">
      <div className={styles.headInset}>
        <h2 className={styles.title}>이번 주 수업</h2>
      </div>
      <ul className={styles.weekDays}>
        {days.map((day) => (
          <li
            key={day.key}
            className={styles.weekDay}
            data-today={day.isToday ? 'true' : 'false'}
            aria-current={day.isToday ? 'date' : undefined}
          >
            <span className={styles.weekDate}>
              <span className={styles.weekNum}>{day.date.getDate()}</span>
              <span className={styles.weekLabel}>{day.label}</span>
            </span>
            <span className={styles.weekClasses}>
              {day.lessons.length === 0 ? (
                <span className={styles.weekEmpty}>{list.isLoadingLessons ? '불러오는 중' : '수업 없음'}</span>
              ) : (
                day.lessons.map((lesson) => (
                  <Link
                    key={`${lesson.class_id}-${lesson.lesson_record_id ?? 'new'}-${lesson.is_adhoc}`}
                    href={
                      lesson.lesson_record_id
                        ? `/lesson/${lesson.lesson_record_id}`
                        : `/lesson/new?class_id=${lesson.class_id}&date=${day.key}&is_adhoc=false`
                    }
                    className={styles.weekClass}
                  >
                    {lesson.class_name}
                  </Link>
                ))
              )}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
