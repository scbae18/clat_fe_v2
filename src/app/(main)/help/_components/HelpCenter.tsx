'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import { format, parseISO } from 'date-fns'
import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'
import Text from '@/components/common/Text'
import Textarea from '@/components/common/Textarea'
import ChevronDown from '@/assets/icons/icon-chevron-down.svg'
import ChevronRight from '@/assets/icons/icon-chevron-right.svg'
import useToast from '@/hooks/useToast'
import { isAxiosError } from '@/lib/api/http'
import { resolveNoticeImageUrl, type UpdateNotice } from '@/lib/whatsNew'
import { updateNotices } from '@/services/updateNotices'
import { helpCenter, type HelpNotice } from '@/services/helpCenter'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import { FAQ_ITEMS, HELP_TABS, KAKAO_INQUIRY_URL, MANUAL_STEPS, type HelpTab } from '../_lib/content'
import * as styles from '../help.css'

const UPDATE_PREVIEW = 4

function readTab(value: string | null): HelpTab {
  if (value === 'manual' || value === 'faq' || value === 'updates' || value === 'notices') return value
  return 'all'
}

function monthDay(value: string): string {
  const date = parseISO(value)
  if (Number.isNaN(date.getTime())) return ''
  return format(date, 'MM.dd')
}

function errorMessage(error: unknown, fallback: string): string {
  if (isAxiosError(error)) {
    const data = error.response?.data as { error?: { message?: string } } | undefined
    return data?.error?.message ?? fallback
  }
  return fallback
}

function UpdateImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={styles.shot} onError={() => setFailed(true)} />
  )
}

function UpdateRows({ notices, focusId }: { notices: UpdateNotice[]; focusId?: number | null }) {
  const [openId, setOpenId] = useState<number | null>(focusId ?? null)
  useEffect(() => {
    if (focusId) setOpenId(focusId)
  }, [focusId])
  if (notices.length === 0) {
    return <p className={styles.empty}>아직 등록된 업데이트가 없어요.</p>
  }
  return (
    <>
      {notices.map((notice) => {
        const open = openId === notice.id
        return (
          <div key={notice.id} className={styles.updateBlock}>
            <button
              type="button"
              className={styles.updateHit}
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : notice.id)}
            >
              <span className={styles.updateDate}>{monthDay(notice.created_at)}</span>
              <span className={styles.updateCopy}>
                <span className={styles.updateTitle}>{notice.title}</span>
                {notice.subtitle ? <span className={styles.updateSub}>{notice.subtitle}</span> : null}
                {open && notice.items.length > 0 ? (
                  <span className={styles.updateDetails}>
                    {notice.items.map((item, index) => (
                      <span key={`${item.title}-${index}`} className={styles.updateItem}>
                        <span className={styles.updateIndex}>{index + 1}</span>
                        <span className={styles.updateItemBody}>
                          {item.title ? <span className={styles.updateItemTitle}>{item.title}</span> : null}
                          {item.description ? <span className={styles.updateItemDesc}>{item.description}</span> : null}
                          {item.image_url ? (
                            <UpdateImage src={resolveNoticeImageUrl(item.image_url)} alt={item.title} />
                          ) : null}
                        </span>
                      </span>
                    ))}
                  </span>
                ) : null}
              </span>
              <span className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}>
                <ChevronDown width={18} height={18} />
              </span>
            </button>
          </div>
        )
      })}
    </>
  )
}

function NoticeRows({ notices, focusId }: { notices: HelpNotice[]; focusId?: number | null }) {
  const [openId, setOpenId] = useState<number | null>(focusId ?? null)
  useEffect(() => {
    if (focusId) setOpenId(focusId)
  }, [focusId])
  if (notices.length === 0) {
    return <p className={styles.empty}>등록된 공지가 없어요.</p>
  }
  return (
    <>
      {notices.map((notice) => {
        const hasBody = notice.body.trim().length > 0
        const open = openId === notice.id
        return (
          <button
            key={notice.id}
            type="button"
            className={`${styles.noticeItem} ${hasBody ? '' : styles.noticeStatic}`}
            aria-expanded={hasBody ? open : undefined}
            onClick={() => {
              if (!hasBody) return
              setOpenId(open ? null : notice.id)
            }}
          >
            {notice.pinned ? (
              <span className={styles.pin}>고정</span>
            ) : (
              <span className={styles.noticeDate}>{monthDay(notice.created_at)}</span>
            )}
            <span className={styles.noticeTitle}>{notice.title}</span>
            {open ? <span className={styles.noticeBody}>{notice.body}</span> : null}
          </button>
        )
      })}
    </>
  )
}

export function UpdateArchive({ notices, limited }: { notices: UpdateNotice[]; limited?: boolean }) {
  const shown = limited ? notices.slice(0, UPDATE_PREVIEW) : notices
  return (
    <section className={styles.card}>
      <UpdateRows notices={shown} />
    </section>
  )
}

export default function HelpCenter() {
  const router = useRouter()
  const params = useSearchParams()
  const tab = readTab(params.get('tab'))
  const openRaw = Number(params.get('open'))
  const openId = Number.isInteger(openRaw) && openRaw > 0 ? openRaw : null
  const toast = useToast()
  const tour = useTutorial()
  const [faqId, setFaqId] = useState<string | null>(params.get('open') || FAQ_ITEMS[0]?.id || null)

  useEffect(() => {
    const next = params.get('open')
    if (tab === 'faq' && next) setFaqId(next)
  }, [params, tab])
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [sending, setSending] = useState(false)

  const noticesQuery = useQuery({
    queryKey: ['help', 'notices'],
    queryFn: () => helpCenter.listNotices(),
    refetchOnWindowFocus: false,
  })
  const updatesQuery = useQuery({
    queryKey: ['update-notices'],
    queryFn: () => updateNotices.list(),
    refetchOnWindowFocus: false,
  })

  const show = (section: Exclude<HelpTab, 'all'>) => tab === 'all' || tab === section

  const goTab = (next: HelpTab) => {
    router.push(next === 'all' ? '/help' : `/help?tab=${next}`)
  }

  const submitFeedback = async () => {
    const body = feedback.trim()
    if (!body) {
      toast.error('의견을 입력해 주세요.')
      return
    }
    setSending(true)
    try {
      await helpCenter.sendFeedback(body)
      setFeedback('')
      setFeedbackOpen(false)
      toast.success('의견을 보냈어요.')
    } catch (error) {
      toast.error(errorMessage(error, '의견을 보내지 못했어요.'))
    } finally {
      setSending(false)
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>도움말 · 소식</h1>
      </header>

      <div className={styles.below}>
        <div className={styles.tabs} role="tablist">
          {HELP_TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              className={styles.tab}
              data-active={tab === item.id ? 'true' : 'false'}
              aria-selected={tab === item.id}
              onClick={() => goTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className={styles.layout}>
          <div className={styles.mainColumn}>
            {show('notices') ? (
              <section className={`${styles.card} ${styles.noticeCard}`}>
                <div className={styles.sectionHead}>
                  <h2 className={styles.sectionTitle}>공지</h2>
                  {tab === 'all' ? (
                    <button type="button" className={styles.seeAll} onClick={() => goTab('notices')}>
                      전체 보기
                    </button>
                  ) : null}
                </div>
                {noticesQuery.isLoading ? (
                  <p className={styles.empty}>공지를 불러오는 중…</p>
                ) : noticesQuery.isError ? (
                  <p className={styles.empty}>공지를 불러오지 못했어요.</p>
                ) : (
                  <NoticeRows notices={noticesQuery.data ?? []} focusId={tab === 'notices' ? openId : null} />
                )}
              </section>
            ) : null}

            {show('updates') ? (
              <section className={styles.card}>
                <div className={styles.sectionHead}>
                  <h2 className={styles.sectionTitle}>업데이트 소식</h2>
                  {tab === 'all' ? (
                    <button type="button" className={styles.seeAll} onClick={() => goTab('updates')}>
                      전체 보기
                    </button>
                  ) : null}
                </div>
                {updatesQuery.isLoading ? (
                  <p className={styles.empty}>업데이트 소식을 불러오는 중…</p>
                ) : updatesQuery.isError ? (
                  <p className={styles.empty}>업데이트 소식을 불러오지 못했어요.</p>
                ) : (
                  <UpdateRows
                    focusId={tab === 'updates' ? openId : null}
                    notices={
                      tab === 'all'
                        ? (updatesQuery.data ?? []).slice(0, UPDATE_PREVIEW)
                        : (updatesQuery.data ?? [])
                    }
                  />
                )}
              </section>
            ) : null}

            {show('manual') ? (
              <section className={styles.card}>
                <div className={styles.sectionHead}>
                  <h2 className={styles.sectionTitle}>사용 매뉴얼</h2>
                </div>
                <div className={styles.startCard}>
                  <div className={styles.startCopy}>
                    <p className={styles.startKicker}>처음이라면 여기부터</p>
                    <p className={styles.startTitle}>연습 데이터로 처음부터 끝까지</p>
                  </div>
                  <button type="button" className={styles.guideButton} onClick={tour.startGuide} disabled={!tour.ready}>
                    가이드 시작
                  </button>
                </div>
                {MANUAL_STEPS.map((item) => {
                  return (
                    <button
                      key={item.label}
                      type="button"
                      className={styles.manualRow}
                      disabled={!tour.ready}
                      onClick={() => tour.focusStep(item.focus)}
                    >
                      <span className={styles.stepLabel}>{item.label}</span>
                      <span className={styles.updateCopy}>
                        <span className={styles.updateTitle}>{item.title}</span>
                        <span className={styles.updateSub}>{item.body}</span>
                      </span>
                      <span className={styles.minute}>{`${item.minutes}분`}</span>
                      <span className={styles.chevron}>
                        <ChevronRight width={18} height={18} />
                      </span>
                    </button>
                  )
                })}
              </section>
            ) : null}

            {show('faq') ? (
              <section className={styles.card}>
                <div className={styles.sectionHead}>
                  <h2 className={styles.sectionTitle}>자주 묻는 질문</h2>
                  {tab === 'all' ? (
                    <button type="button" className={styles.seeAll} onClick={() => goTab('faq')}>
                      전체 보기
                    </button>
                  ) : null}
                </div>
                {FAQ_ITEMS.map((item) => {
                  const open = faqId === item.id
                  return (
                    <div key={item.id} className={styles.faqBlock}>
                      <button
                        type="button"
                        className={styles.faqHit}
                        aria-expanded={open}
                        onClick={() => setFaqId(open ? null : item.id)}
                      >
                        <span className={styles.qMark}>Q</span>
                        <span className={styles.faqQuestion}>{item.question}</span>
                        <span className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}>
                          <ChevronDown width={18} height={18} />
                        </span>
                      </button>
                      {open ? <p className={styles.answer}>{item.answer}</p> : null}
                    </div>
                  )
                })}
              </section>
            ) : null}
          </div>

          <aside className={styles.rail}>
            <div className={styles.inquiryCard}>
              <div className={styles.startCopy}>
                <p className={styles.inquiryTitle}>해결이 안 되시나요?</p>
                <p className={styles.inquiryBody}>카카오톡 채널로 문의하시면 클랫 팀이 직접 답변드려요.</p>
              </div>
              <a href={KAKAO_INQUIRY_URL} target="_blank" rel="noreferrer" className={styles.kakaoLink}>
                카카오톡으로 문의하기
              </a>
            </div>
            <div className={styles.requestCard}>
              <div className={styles.startCopy}>
                <p className={styles.requestTitle}>원하는 기능이 있나요?</p>
                <p className={styles.inquiryBody}>
                  테스터 의견은 빠르게 반영해요.
                  <br />
                  불편했던 점도 편하게 남겨주세요.
                </p>
              </div>
              <button type="button" className={styles.feedbackButton} onClick={() => setFeedbackOpen(true)}>
                의견 보내기
              </button>
            </div>
          </aside>
        </div>
      </div>

      <Modal
        isOpen={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        size="md"
        footer={
          <div className={styles.modalActions}>
            <Button type="button" variant="ghost" size="md" onClick={() => setFeedbackOpen(false)}>
              취소
            </Button>
            <Button type="submit" form="help-feedback" variant="primary" size="md" disabled={sending}>
              보내기
            </Button>
          </div>
        }
      >
        <form
          id="help-feedback"
          className={styles.modalForm}
          onSubmit={(event) => {
            event.preventDefault()
            void submitFeedback()
          }}
        >
          <Text as="h2" variant="headingSm">
            의견 보내기
          </Text>
          <Textarea
            value={feedback}
            onChange={(event) => setFeedback(event.target.value)}
            maxLength={1000}
            rows={6}
            placeholder="필요한 기능이나 불편한 점을 적어 주세요."
          />
        </form>
      </Modal>
    </div>
  )
}
