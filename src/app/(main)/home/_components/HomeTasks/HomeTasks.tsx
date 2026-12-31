'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import ChevronRightIcon from '@/assets/icons/icon-chevron-right.svg'
import { homeService } from '@/services/home'
import type { BriefingItem } from '@/types/home'
import * as styles from './HomeTasks.css'

const SKELETON_CARDS = [0, 1, 2] as const
const FADE_MS = 200

export const LINKS = [
  { href: '/lesson', label: '수업 입력', icon: 'lesson', src: '/home/quick/lesson.svg' },
  { href: '/alimtalk/broadcast', label: '공지 보내기', icon: 'notice', src: '/home/quick/notice.svg' },
  { href: '/alimtalk/history', label: '보낸 문자', icon: 'sent', src: '/home/quick/sent.svg' },
  { href: '/management?tab=students', label: '학생 관리', icon: 'student', src: '/home/quick/student.svg' },
] as const

export function subjectOf(title: string): string {
  const markers = [' 수업을 만들어', ' 입력을 이어서', ' 알림톡을 보내', ' 알림톡이 예약', ' 예약 알림톡을']
  for (const marker of markers) {
    const index = title.indexOf(marker)
    if (index > 0) return title.slice(0, index)
  }
  return title
}

export function taskCopy(item: BriefingItem): { title: string; body: string } {
  if (item.kind === 'LESSON_MISSING') return { title: '수업 만들기', body: '오늘 수업을 만들어 주세요.' }
  if (item.kind === 'LESSON_INPUT') return { title: '수업 입력', body: '수업이 끝나면 출결과 과제, 점수를 입력해 주세요.' }
  if (item.kind === 'LESSON_UNSENT') return { title: '알림톡 발송', body: '입력은 끝났고 학부모에게 아직 보내지 않았어요.' }
  if (item.kind === 'LESSON_SCHEDULED') {
    return { title: '알림톡 예약', body: item.sub ? `${item.sub}에 보내기로 되어 있어요.` : '알림톡이 예약되어 있어요.' }
  }
  return { title: '발송 실패', body: item.sub || '통수가 모자라 전체가 나가지 않았어요.' }
}

export function taskItems(items: BriefingItem[]): BriefingItem[] {
  return items.filter((item) => item.kind !== 'CALENDAR')
}

export function useHomeTasks() {
  const [items, setItems] = useState<BriefingItem[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let cancelled = false
    void homeService
      .today()
      .then((result) => {
        if (cancelled) return
        setItems(taskItems(result.items))
        setStatus('ready')
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  return { items, status }
}

export function HomeQuickLinks() {
  return (
    <nav className={styles.chips} aria-label="빠른 이동">
        {LINKS.map((link) => (
          <Link key={link.href} href={link.href} className={styles.chip}>
            <span className={styles.glyph} data-icon={link.icon}>
              <img className={styles.glyphImg} src={link.src} alt="" />
            </span>
            {link.label}
          </Link>
        ))}
    </nav>
  )
}

export default function HomeTasks({
  items,
  status,
}: {
  items: BriefingItem[]
  status: 'loading' | 'ready' | 'error'
}) {
  const clock = new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date())
  const pageSize = 3
  const pages = Math.max(1, Math.ceil(items.length / pageSize))
  const [page, setPage] = useState(0)
  const current = Math.min(page, pages - 1)
  const visible = items.slice(current * pageSize, current * pageSize + pageSize)
  const [exiting, setExiting] = useState(false)
  const wasLoading = useRef(status === 'loading')
  const revealing = exiting || (wasLoading.current && status !== 'loading')
  const showSkeleton = status === 'loading' || revealing

  const showPage = (index: number) => {
    setPage((index + pages) % pages)
  }

  useEffect(() => {
    if (status === 'loading') {
      wasLoading.current = true
      setExiting(false)
      return
    }
    if (!wasLoading.current) return
    wasLoading.current = false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      wasLoading.current = false
      setExiting(false)
      return
    }
    setExiting(true)
    const timer = window.setTimeout(() => {
      wasLoading.current = false
      setExiting(false)
    }, FADE_MS)
    return () => window.clearTimeout(timer)
  }, [status])

  return (
    <section className={styles.card} aria-label="할 일" aria-busy={status === 'loading'}>
      <div>
        <h2 className={styles.title}>✦  AI 조교가 추천하는 할 일</h2>
        <p className={styles.meta}>
          {status === 'ready' ? (
            <>
              오늘 {clock} 기준 <span className={styles.metaCount}>{items.length}건</span>
            </>
          ) : (
            '오늘 할 일'
          )}
        </p>
      </div>
      <div className={`${styles.stage}${showSkeleton ? ` ${styles.stageBusy}` : ''}`}>
        {showSkeleton ? (
          <div
            className={`${styles.scroller}${revealing ? ` ${styles.overlay} ${styles.fadeLeave}` : ''}`}
            aria-hidden="true"
          >
            {SKELETON_CARDS.map((card) => (
              <div key={card} className={`${styles.task} ${styles.skeletonCard}`}>
                <span className={styles.cardTop}>
                  <span className={styles.skeletonSubject} />
                  <span className={styles.skeletonBadge} />
                </span>
                <span className={styles.skeletonTitle} />
                <span className={styles.skeletonBody} />
                <span className={styles.skeletonBodyShort} />
                <span className={styles.shimmerTrack}>
                  <span className={styles.shimmer} />
                </span>
              </div>
            ))}
          </div>
        ) : null}
        {status === 'loading' ? <p className={styles.srOnly}>불러오는 중</p> : null}
        {status === 'error' ? (
          <p className={`${styles.empty}${revealing ? ` ${styles.fadeEnter}` : ''}`}>할 일을 불러오지 못했어요.</p>
        ) : null}
        {status === 'ready' && items.length === 0 ? (
          <p className={`${styles.empty}${revealing ? ` ${styles.fadeEnter}` : ''}`}>오늘 할 일을 모두 마쳤어요</p>
        ) : null}
        {status === 'ready' && items.length > 0 ? (
          <div
            className={`${styles.scroller}${revealing ? ` ${styles.fadeEnter}` : ''}`}
            data-paged={items.length > pageSize ? 'true' : 'false'}
          >
            {visible.map((item) => {
              const copy = taskCopy(item)
              const body = (
                <>
                  <span className={styles.cardTop}>
                    <span className={styles.subject}>{subjectOf(item.title)}</span>
                    <span className={styles.badge}>오늘</span>
                  </span>
                  <span className={styles.cardTitle}>{copy.title}</span>
                  <span className={styles.cardBody}>{copy.body}</span>
                </>
              )
              return item.href ? (
                <Link key={`${item.kind}-${item.lesson_id ?? item.class_id ?? item.title}`} href={item.href} className={styles.task}>
                  {body}
                </Link>
              ) : (
                <div key={`${item.kind}-${item.title}`} className={styles.task}>
                  {body}
                </div>
              )
            })}
          </div>
        ) : null}
      </div>
      {status === 'ready' && pages > 1 && !revealing ? (
        <>
          <button type="button" className={styles.next} aria-label="다음 할 일" onClick={() => showPage(current + 1)}>
            <ChevronRightIcon width={24} height={24} aria-hidden />
          </button>
          <div className={styles.pager}>
            {Array.from({ length: pages }, (_, index) => (
              <button
                key={index}
                type="button"
                className={styles.pagerDot}
                data-active={index === current ? 'true' : 'false'}
                aria-label={`${index + 1}번째 할 일`}
                onClick={() => showPage(index)}
              />
            ))}
          </div>
        </>
      ) : null}
    </section>
  )
}
