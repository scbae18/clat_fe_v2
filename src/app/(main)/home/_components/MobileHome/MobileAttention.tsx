'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { studentService } from '@/services/student'
import type { AttentionStudent } from '@/types/student'
import { attentionSub } from '../HomeAttention/HomeAttention'
import * as styles from './MobileHome.css'

const PREVIEW = 3

export default function MobileAttention() {
  const [students, setStudents] = useState<AttentionStudent[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    let cancelled = false
    void studentService
      .getAttentionStudents()
      .then((rows) => {
        if (cancelled) return
        setStudents(rows)
        setStatus('ready')
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  const visible = expanded ? students : students.slice(0, PREVIEW)

  return (
    <section className={styles.section} aria-label="관심이 필요한 학생">
      <div className={styles.head}>
        <div className={styles.titleRow}>
          <h2 className={styles.title}>관심이 필요한 학생</h2>
          {status === 'ready' && students.length > 0 ? <span className={styles.count}>{students.length}</span> : null}
        </div>
        {students.length > PREVIEW ? (
          <button
            type="button"
            className={styles.textAction}
            data-tone="muted"
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? '접기' : '더보기'}
          </button>
        ) : null}
      </div>
      {status === 'loading' ? <p className={styles.notice}>불러오는 중</p> : null}
      {status === 'error' ? <p className={styles.notice}>챙겨볼 학생을 불러오지 못했어요.</p> : null}
      {status === 'ready' && students.length === 0 ? <p className={styles.notice}>지금은 챙겨볼 학생이 없어요.</p> : null}
      {visible.map((student) => {
        const main = student.reasons[0]
        const sub = attentionSub(main)
        return (
          <article key={student.student_id} className={styles.person}>
            <span className={styles.personAvatar} aria-hidden>
              {student.student_name.slice(0, 1)}
            </span>
            <div className={styles.personBody}>
              <div className={styles.personHead}>
                <span className={styles.personName}>{student.student_name}</span>
                {student.class_names.length > 0 ? (
                  <span className={styles.personClass}>{student.class_names.join(', ')}</span>
                ) : null}
                {student.has_lesson_today ? <span className={styles.personToday}>오늘 등원</span> : null}
              </div>
              {main ? <p className={styles.personReason}>{main.text}</p> : null}
              {sub ? <p className={styles.personDetail}>{sub}</p> : null}
              <div className={styles.personActions}>
                <Link href={`/alimtalk/broadcast?student_id=${student.student_id}`} className={styles.textAction}>
                  → 공지 보내기
                </Link>
                <Link href={`/students/${student.student_id}`} className={styles.textAction}>
                  → 학생 대시보드
                </Link>
              </div>
            </div>
          </article>
        )
      })}
    </section>
  )
}
