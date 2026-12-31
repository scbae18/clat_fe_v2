'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { MobileIcon } from '@/components/mobile/MobileUi'
import { helpCenter, type HelpNotice } from '@/services/helpCenter'
import { updateNotices } from '@/services/updateNotices'
import type { UpdateNotice } from '@/lib/whatsNew'
import * as styles from './MobileHome.css'

const SLIDE_MS = 5000

type Slide = { key: string; tag: string; title: string; href: string; at: string }

export default function MobileNews() {
  const [slides, setSlides] = useState<Slide[] | null>(null)
  const [index, setIndex] = useState(0)
  const touchX = useRef<number | null>(null)

  useEffect(() => {
    let cancelled = false
    void Promise.all([
      updateNotices.list().catch(() => [] as UpdateNotice[]),
      helpCenter.listNotices().catch(() => [] as HelpNotice[]),
    ]).then(([updates, notices]) => {
      if (cancelled) return
      const rows: Slide[] = [
        ...updates.map((notice) => ({
          key: `update-${notice.id}`,
          tag: '업데이트',
          title: notice.title,
          href: `/help?tab=updates&open=${notice.id}`,
          at: notice.created_at,
        })),
        ...notices.map((notice) => ({
          key: `notice-${notice.id}`,
          tag: '공지',
          title: notice.title,
          href: `/help?tab=notices&open=${notice.id}`,
          at: notice.created_at,
        })),
      ]
      setSlides(rows.sort((a, b) => b.at.localeCompare(a.at)).slice(0, 3))
    })
    return () => {
      cancelled = true
    }
  }, [])

  const total = slides?.length ?? 0

  useEffect(() => {
    if (total < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % total), SLIDE_MS)
    return () => window.clearTimeout(timer)
  }, [index, total])

  const move = (delta: number) => {
    if (total > 1) setIndex((current) => (current + delta + total) % total)
  }

  return (
    <section className={styles.section} aria-label="클랫 소식">
      <div className={styles.headInset}>
        <div className={styles.headText}>
          <h2 className={styles.title}>클랫 소식</h2>
        </div>
        <Link href="/help" className={styles.textAction} data-tone="muted">
          도움말과 소식
          <MobileIcon name="chevron-muted" size={16} className={styles.flip} />
        </Link>
      </div>
      <div
        className={styles.news}
        onTouchStart={(event) => {
          touchX.current = event.touches[0]?.clientX ?? null
        }}
        onTouchEnd={(event) => {
          const end = event.changedTouches[0]?.clientX
          if (touchX.current != null && end != null && Math.abs(end - touchX.current) > 40) {
            move(end < touchX.current ? 1 : -1)
          }
          touchX.current = null
        }}
      >
        {slides && total > 0 ? (
          <div className={styles.newsTrack} data-index={index}>
            {slides.map((slide, slideIndex) => (
              <Link
                key={slide.key}
                href={slide.href}
                className={styles.newsRow}
                aria-hidden={slideIndex !== index}
                tabIndex={slideIndex === index ? 0 : -1}
              >
                <span className={styles.newsContent}>
                  <span className={styles.newsTag}>{slide.tag}</span>
                  <span className={styles.newsTitle}>{slide.title}</span>
                </span>
                <MobileIcon name="chevron-right-20" size={20} />
              </Link>
            ))}
          </div>
        ) : (
          <p className={styles.newsEmpty}>{slides ? '아직 소식이 없어요.' : '불러오는 중'}</p>
        )}
      </div>
    </section>
  )
}
