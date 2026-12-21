'use client'

import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import ChevronLeftIcon from '@/assets/icons/icon-chevron-left.svg'
import ChevronRightIcon from '@/assets/icons/icon-chevron-right.svg'
import FlagIcon from '@/assets/icons/icon-flag.svg'
import HelpIcon from '@/assets/icons/icon-help.svg'
import MailIcon from '@/assets/icons/icon-mail.svg'
import MessageCircleIcon from '@/assets/icons/icon-message-circle.svg'
import FeedbackModal from '@/components/help/FeedbackModal/FeedbackModal'
import { helpCenter, type HelpNotice } from '@/services/helpCenter'
import { updateNotices } from '@/services/updateNotices'
import { FAQ_ITEMS, KAKAO_INQUIRY_URL } from '@/app/(main)/help/_lib/content'
import type { UpdateNotice } from '@/lib/whatsNew'
import * as styles from './HomeRail.css'

type Slide = { key: string; title: string; href: string }

const POSTS = [
  { title: '학부모 문자 쓰다가 퇴근 놓치셨죠?', meta: '11.22 · 카드뉴스' },
  { title: '클랫과 함께하실 강사님을 모집합니다', meta: '11.05 · 강사 모집' },
]

const NEWS_SLIDE_MS = 5000

function RailLink({
  label,
  children,
  onClick,
  href,
}: {
  label: string
  children: ReactNode
  onClick?: () => void
  href?: string
}) {
  const tip = (
    <span className={styles.railTip} aria-hidden>
      {label}
    </span>
  )
  if (href) {
    return (
      <a className={styles.railIcon} href={href} target="_blank" rel="noreferrer" aria-label={label}>
        {children}
        {tip}
      </a>
    )
  }
  return (
    <button type="button" className={styles.railIcon} aria-label={label} onClick={onClick}>
      {children}
      {tip}
    </button>
  )
}

export default function HomeRail({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const router = useRouter()
  const [updates, setUpdates] = useState<UpdateNotice[]>([])
  const [notices, setNotices] = useState<HelpNotice[]>([])
  const [slide, setSlide] = useState(0)
  const [feedbackOpen, setFeedbackOpen] = useState(false)

  useEffect(() => {
    let cancelled = false
    void Promise.all([
      updateNotices.list().catch(() => [] as UpdateNotice[]),
      helpCenter.listNotices().catch(() => [] as HelpNotice[]),
    ]).then(([nextUpdates, nextNotices]) => {
      if (cancelled) return
      setUpdates(nextUpdates)
      setNotices(nextNotices)
    })
    return () => {
      cancelled = true
    }
  }, [])

  const slides = useMemo(() => {
    const rows: Array<Slide & { at: string }> = [
      ...updates.map((notice) => ({
        key: `update-${notice.id}`,
        title: notice.title,
        href: `/help?tab=updates&open=${notice.id}`,
        at: notice.created_at,
      })),
      ...notices.map((notice) => ({
        key: `notice-${notice.id}`,
        title: notice.title,
        href: `/help?tab=notices&open=${notice.id}`,
        at: notice.created_at,
      })),
    ]
    return rows.sort((a, b) => b.at.localeCompare(a.at)).slice(0, 3)
  }, [updates, notices])

  const index = slides.length === 0 ? 0 : Math.min(slide, slides.length - 1)
  const newsHref = slides[0]?.href ?? '/help?tab=updates'

  useEffect(() => {
    if (slide >= slides.length) setSlide(0)
  }, [slide, slides.length])

  useEffect(() => {
    if (collapsed || slides.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setTimeout(() => {
      setSlide((current) => (current === slide ? (current + 1) % slides.length : current))
    }, NEWS_SLIDE_MS)
    return () => window.clearTimeout(timer)
  }, [collapsed, slide, slides.length])

  return (
    <aside className={styles.rail} data-collapsed={collapsed ? 'true' : 'false'}>
      <div className={styles.head}>
        <button
          type="button"
          className={styles.collapse}
          aria-expanded={!collapsed}
          aria-label={collapsed ? '오른쪽 펼치기' : '오른쪽 접기'}
          onClick={onToggle}
        >
          {collapsed ? <ChevronLeftIcon width={24} height={24} /> : <ChevronRightIcon width={24} height={24} />}
        </button>
        <div className={styles.iconRail}>
          <span className={styles.railDivider} />
          <RailLink label="클랫 소식" onClick={() => router.push(newsHref)}>
            <FlagIcon width={24} height={24} />
          </RailLink>
          <RailLink label="자주 묻는 질문" onClick={() => router.push('/help?tab=faq')}>
            <HelpIcon width={24} height={24} />
          </RailLink>
          <RailLink label="카톡 상담하기" href={KAKAO_INQUIRY_URL}>
            <MessageCircleIcon width={24} height={24} />
          </RailLink>
          <RailLink label="기능 요청 · 문의" onClick={() => setFeedbackOpen(true)}>
            <MailIcon width={24} height={24} />
          </RailLink>
        </div>
      </div>
      <div className={styles.clip}>
      <div className={styles.railBody} inert={collapsed} aria-hidden={collapsed}>
      <section className={styles.newsBlock} aria-label="클랫 소식">
        <div className={styles.blockHead}>
          <h2 className={styles.heading}>클랫 소식</h2>
          {slides.length > 1 ? (
            <span className={styles.dots}>
              {slides.map((item, dotIndex) => (
                <button
                  key={item.key}
                  type="button"
                  className={styles.dot}
                  data-active={dotIndex === index ? 'true' : 'false'}
                  aria-label={`${dotIndex + 1}번째 소식`}
                  aria-current={dotIndex === index ? 'true' : undefined}
                  onClick={() => setSlide(dotIndex)}
                />
              ))}
            </span>
          ) : null}
        </div>
        {slides.length > 0 ? (
          <div className={styles.viewport}>
            <div className={styles.track} data-index={index}>
              {slides.map((item, itemIndex) => (
                <button
                  key={item.key}
                  type="button"
                  className={styles.banner}
                  aria-hidden={itemIndex !== index}
                  tabIndex={itemIndex === index ? 0 : -1}
                  onClick={() => router.push(item.href)}
                >
                  <span className={styles.bannerTag}>업데이트</span>
                  <span className={styles.bannerTitle}>{item.title}</span>
                  <img className={styles.bannerArt} src="/home/news-chart.svg" alt="" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <p className={styles.muted}>아직 소식이 없어요.</p>
        )}
      </section>

      <section className={styles.faqBlock} aria-label="자주 묻는 질문">
        <button type="button" className={styles.linkHeading} onClick={() => router.push('/help?tab=faq')}>
          자주 묻는 질문
          <img src="/home/chevron-16.svg" alt="" />
        </button>
        <div className={styles.faq}>
          <button type="button" className={styles.faqItem} onClick={() => router.push(`/help?tab=faq&open=${FAQ_ITEMS[0].id}`)}>
            <span className={styles.q}>Q</span>
            {FAQ_ITEMS[0].question}
          </button>
          <span className={styles.faqLine} />
          <button type="button" className={styles.faqItem} onClick={() => router.push(`/help?tab=faq&open=${FAQ_ITEMS[1].id}`)}>
            <span className={styles.q}>Q</span>
            {FAQ_ITEMS[1].question}
          </button>
          <span className={styles.faqLine} />
          <button type="button" className={styles.faqItem} data-kind="guide" onClick={() => router.push('/help?tab=manual')}>
            <span className={styles.guide}>가이드</span>
            처음 쓰는 분을 위한 5분 사용법
          </button>
        </div>
      </section>

      <section className={styles.contact} aria-label="문의">
        <a className={styles.contactCard} data-tone="kakao" href={KAKAO_INQUIRY_URL} target="_blank" rel="noreferrer">
          <span>
            <span className={styles.contactTitle}>카톡 상담하기</span>
            <span className={styles.contactBody}>카카오톡 채널로 편하게 물어보세요.</span>
          </span>
          <span className={styles.arrow} aria-hidden>→</span>
        </a>
        <button type="button" className={styles.contactCard} data-tone="ask" onClick={() => setFeedbackOpen(true)}>
          <span>
            <span className={styles.contactTitle}>기능 요청 · 문의</span>
            <span className={styles.contactBody}>
              원하는 기능을 알려주세요.
              <br />
              빠르게 의견 반영할게요.
            </span>
          </span>
          <span className={styles.arrow} aria-hidden>→</span>
        </button>
      </section>

      <section className={styles.igBlock} aria-label="클랫 인스타그램">
        <h2 className={styles.heading}>클랫 인스타그램</h2>
        <div className={styles.posts}>
          <article className={styles.post}>
            <div className={styles.thumb}>
              <img className={styles.thumbPhoto} src="/home/ig-cover.png" alt="" />
              <div className={styles.thumbShade} />
              <p className={styles.thumbCopy}>
                학부모 문자 쓰다가
                <br />
                퇴근 놓치셨죠?
                <br />
                <span className={styles.thumbAccent}>( 오늘도... )</span>
              </p>
            </div>
            <p className={styles.postTitle}>{POSTS[0].title}</p>
            <p className={styles.postMeta}>{POSTS[0].meta}</p>
          </article>
          <article className={styles.post}>
            <div className={`${styles.thumb} ${styles.thumbPlain}`}>
              <span className={styles.thumbBadge}>클랫 파트너 모집</span>
              <p className={styles.thumbCopy}>
                클랫과 함께하실
                <br />
                강사님을 모집합니다
              </p>
            </div>
            <p className={styles.postTitle}>{POSTS[1].title}</p>
            <p className={styles.postMeta}>{POSTS[1].meta}</p>
          </article>
        </div>
      </section>
      </div>
      </div>

      <FeedbackModal isOpen={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </aside>
  )
}
