'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { studentService } from '@/services/student'
import type { AttentionStudent } from '@/types/student'
import * as styles from './HomeAttention.css'

const PREVIEW = 4

export default function HomeAttention() {
  const [students, setStudents] = useState<AttentionStudent[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [expanded, setExpanded] = useState(false)
  const more = students.length > PREVIEW
  const visible = expanded ? students : students.slice(0, PREVIEW)

  useEffect(() => {
    let cancelled = false
    void studentService
      .getAttentionStudents()
      .then((rows) => {
        if (!cancelled) {
          setStudents(rows)
          setStatus('ready')
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section className={styles.card} aria-label="관심이 필요한 학생">
      <div className={styles.head}>
        <h2 className={styles.title}>관심이 필요한 학생</h2>
        {status === 'ready' && students.length > 0 ? <span className={styles.count}>{students.length}</span> : null}
      </div>
      {status === 'loading' ? <p className={styles.empty}>불러오는 중</p> : null}
      {status === 'error' ? <p className={styles.empty}>챙겨볼 학생을 불러오지 못했어요.</p> : null}
      {status === 'ready' && students.length === 0 ? <p className={styles.empty}>지금은 챙겨볼 학생이 없어요.</p> : null}
      {status === 'ready' && students.length > 0 ? (
        <div className={styles.row}>
          <div className={styles.scroller} data-wrap={expanded && more ? 'true' : 'false'}>
            {visible.map((student) => (
              <Link key={student.student_id} href={`/students/${student.student_id}`} className={styles.person}>
                <span className={styles.who}>
                  <span className={styles.avatar} aria-hidden>
                    {student.student_name.slice(0, 1)}
                  </span>
                  <span className={styles.whoText}>
                    <span className={styles.name}>{student.student_name}</span>
                    {student.has_lesson_today ? <span className={styles.today}>오늘 등원</span> : null}
                    {student.class_names.length > 0 ? (
                      <span className={styles.className}>[ {student.class_names.join(' · ')}]</span>
                    ) : null}
                  </span>
                </span>
                {student.reasons[0] ? <span className={styles.headline}>{student.reasons[0].text}</span> : null}
                {student.reasons.length > 1 ? (
                  <span className={styles.detail}>
                    {student.reasons.slice(1).map((reason) => (
                      <span key={`${reason.code}-${reason.lesson_date}-${reason.class_name}`}>{reason.text}</span>
                    ))}
                  </span>
                ) : null}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
      {status === 'ready' && more && !expanded ? (
        <button type="button" className={styles.more} onClick={() => setExpanded(true)}>
          더보기
        </button>
      ) : null}
    </section>
  )
}
