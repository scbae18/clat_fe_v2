'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import ChevronLeftIcon from '@/assets/icons/icon-chevron-left.svg'
import ChevronRightIcon from '@/assets/icons/icon-chevron-right.svg'
import { studentService } from '@/services/student'
import type { AttentionReason, AttentionStudent } from '@/types/student'
import * as styles from './HomeAttention.css'

const PAGE_SIZE = 3

export function attentionSub(reason: AttentionReason | undefined): string | null {
  if (!reason) return null
  if (reason.code === 'ABSENT_STREAK') return '학부모님께 직접 연락해보는 것을 추천해요'
  if (reason.code === 'INCOMPLETE_PILEUP') return '과제를 직접 확인해보는 것을 추천해요'
  if (reason.code === 'SCORE_DROP') {
    const scores = reason.text.match(/(\d+(?:\.\d+)?)점\s*→\s*(\d+(?:\.\d+)?)점/)
    if (!scores) return null
    return `최근 사이에 ${scores[1]}점에서 ${scores[2]}점으로 떨어졌어요`
  }
  return null
}

export default function HomeAttention() {
  const [students, setStudents] = useState<AttentionStudent[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [page, setPage] = useState(0)
  const pages = Math.max(1, Math.ceil(students.length / PAGE_SIZE))
  const current = Math.min(page, pages - 1)
  const visible = students.slice(current * PAGE_SIZE, current * PAGE_SIZE + PAGE_SIZE)
  const paged = pages > 1

  const showPage = (index: number) => {
    setPage((index + pages) % pages)
  }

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
          <div className={styles.scroller} data-paged={paged ? 'true' : 'false'}>
            {visible.map((student) => {
              const main = student.reasons[0]
              const sub = attentionSub(main)
              return (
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
                  {main || sub ? (
                    <span className={styles.copy}>
                      {main ? <span className={styles.headline}>{main.text}</span> : null}
                      {sub ? <span className={styles.detail}>{sub}</span> : null}
                    </span>
                  ) : null}
                  <span className={styles.open}>→ 학생 대시보드</span>
                </Link>
              )
            })}
          </div>
          {current > 0 ? (
            <button type="button" className={styles.prev} aria-label="이전 학생" onClick={() => showPage(current - 1)}>
              <ChevronLeftIcon width={24} height={24} aria-hidden />
            </button>
          ) : null}
          {paged ? (
            <button type="button" className={styles.next} aria-label="다음 학생" onClick={() => showPage(current + 1)}>
              <ChevronRightIcon width={24} height={24} aria-hidden />
            </button>
          ) : null}
        </div>
      ) : null}
      {status === 'ready' && paged ? (
        <div className={styles.pager}>
          {Array.from({ length: pages }, (_, index) => (
            <button
              key={index}
              type="button"
              className={styles.pagerDot}
              data-active={index === current ? 'true' : 'false'}
              aria-label={`${index + 1}번째 학생`}
              aria-current={index === current ? 'true' : undefined}
              onClick={() => showPage(index)}
            />
          ))}
        </div>
      ) : null}
    </section>
  )
}
