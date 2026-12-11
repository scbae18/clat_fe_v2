'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import Modal from '@/components/common/Modal'
import Textarea from '@/components/common/Textarea'
import Button from '@/components/common/Button'
import CloseIcon from '@/assets/icons/plan/icon-x-close.svg'
import useToast from '@/hooks/useToast'
import { isAxiosError } from '@/lib/api/http'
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

function errorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    const data = error.response?.data as { error?: { message?: string } } | undefined
    return data?.error?.message ?? '의견을 보내지 못했어요.'
  }
  return '의견을 보내지 못했어요.'
}

export default function HomeRail() {
  const router = useRouter()
  const toast = useToast()
  const [updates, setUpdates] = useState<UpdateNotice[]>([])
  const [notices, setNotices] = useState<HelpNotice[]>([])
  const [slide, setSlide] = useState(0)
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [sending, setSending] = useState(false)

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

  useEffect(() => {
    if (slide >= slides.length) setSlide(0)
  }, [slide, slides.length])

  useEffect(() => {
    if (!feedbackOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      setFeedbackOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [feedbackOpen])

  const closeFeedback = () => setFeedbackOpen(false)

  const submit = async () => {
    const body = feedback.trim()
    if (!body || sending) return
    setSending(true)
    try {
      await helpCenter.sendFeedback(body)
      setFeedback('')
      setFeedbackOpen(false)
      toast.success('의견을 보냈어요.')
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setSending(false)
    }
  }

  return (
    <aside className={styles.rail}>
      <section className={styles.block} aria-label="클랫 소식">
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
            <span className={styles.contactBody}>원하는 기능을 알려주세요. 빠르게 의견 반영할게요.</span>
          </span>
          <span className={styles.arrow} aria-hidden>→</span>
        </button>
      </section>

      <section className={styles.block} aria-label="클랫 인스타그램">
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

      <Modal isOpen={feedbackOpen} onClose={closeFeedback} size="panel">
        <form
          className={styles.form}
          onSubmit={(event) => {
            event.preventDefault()
            void submit()
          }}
        >
          <div className={styles.formHead}>
            <h2 className={styles.formTitle}>의견 보내기</h2>
            <button type="button" className={styles.closeButton} aria-label="닫기" onClick={closeFeedback}>
              <CloseIcon width={24} height={24} />
            </button>
          </div>
          <p className={styles.formHint}>필요한 기능이나 불편한 점을 알려주세요. 답변은 카카오톡으로 드려요.</p>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>내용</span>
            <Textarea
              value={feedback}
              onChange={(event) => setFeedback(event.target.value)}
              maxLength={1000}
              placeholder="예) 수업 입력에서 학생 순서를 바꾸고 싶어요"
            />
          </label>
          <div className={styles.actions}>
            <Button type="button" variant="ghost" size="form" onClick={closeFeedback}>취소</Button>
            <Button type="submit" variant="primary" size="form" disabled={sending || feedback.trim().length === 0}>
              {sending ? '보내는 중' : '보내기'}
            </Button>
          </div>
        </form>
      </Modal>
    </aside>
  )
}
