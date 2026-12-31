'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { BriefingItem } from '@/types/home'
import { subjectOf, taskCopy } from '../HomeTasks/HomeTasks'
import * as styles from './MobileHome.css'

const TONES = ['blue', 'green', 'yellow', 'gray'] as const

function seoulClock(): string {
  return new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date())
}

export default function MobileTasks({
  items,
  status,
}: {
  items: BriefingItem[]
  status: 'loading' | 'ready' | 'error'
}) {
  const [clock] = useState(seoulClock)

  return (
    <section className={styles.section} aria-label="할 일" aria-busy={status === 'loading'}>
      <div className={styles.headText}>
        <h2 className={styles.titleBrand}>✦ AI 조교가 추천하는 할 일</h2>
        <p className={styles.sub}>{status === 'ready' ? `오늘 ${clock} 기준 ${items.length}건` : '오늘 할 일'}</p>
      </div>
      {status === 'loading' ? (
        <>
          <p className={styles.srOnly}>불러오는 중</p>
          <div className={styles.scroller} aria-hidden>
            {[0, 1, 2].map((index) => (
              <div key={index} className={styles.pickSkeleton} />
            ))}
          </div>
        </>
      ) : null}
      {status === 'error' ? <p className={styles.notice}>할 일을 불러오지 못했어요.</p> : null}
      {status === 'ready' && items.length === 0 ? <p className={styles.notice}>오늘 할 일을 모두 마쳤어요</p> : null}
      {status === 'ready' && items.length > 0 ? (
        <div className={styles.scroller}>
          {items.map((item, index) => {
            const copy = taskCopy(item)
            const tone = index === 0 ? 'brand' : TONES[(index - 1) % TONES.length]
            const className = `${styles.pick} ${styles.pickTone[tone]}`
            const key = `${item.kind}-${item.lesson_id ?? item.class_id ?? item.title}-${index}`
            const subject = subjectOf(item.title)
            const content = (
              <>
                <span className={styles.pickTop}>
                  <span className={styles.pickSubject} title={subject}>
                    {subject}
                  </span>
                  <span className={styles.pickChip}>오늘</span>
                </span>
                <span className={styles.pickText}>
                  <span className={styles.pickTitle}>{copy.title}</span>
                  <span className={styles.pickBody}>{copy.body}</span>
                </span>
              </>
            )
            return item.href ? (
              <Link key={key} href={item.href} className={className}>
                {content}
              </Link>
            ) : (
              <div key={key} className={className}>
                {content}
              </div>
            )
          })}
        </div>
      ) : null}
    </section>
  )
}
