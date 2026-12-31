'use client'

import { useEffect, useState } from 'react'
import TabIndicator from '@/components/common/TabIndicator/TabIndicator'
import { tabBarMotion } from '@/components/common/TabIndicator/tabIndicator.css'
import { useTabIndicator } from '@/components/common/TabIndicator/useTabIndicator'
import { useTabPanelMotion } from '@/components/common/TabIndicator/useTabPanelMotion'
import { useRouter, useSearchParams } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import { format, parseISO } from 'date-fns'
import FeedbackModal from '@/components/help/FeedbackModal/FeedbackModal'
import ChevronDown from '@/assets/icons/icon-chevron-down.svg'
import ChevronRight from '@/assets/icons/icon-chevron-right.svg'
import HelpAccordionPanel from './HelpAccordionPanel/HelpAccordionPanel'
import { resolveNoticeImageUrl, type UpdateNotice } from '@/lib/whatsNew'
import { updateNotices } from '@/services/updateNotices'
import { helpCenter, type HelpNotice } from '@/services/helpCenter'
import { studentService } from '@/services/student'
import { useToastStore } from '@/stores/toastStore'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import {
  FAQ_GROUPS,
  FAQ_ITEMS,
  HELP_TABS,
  KAKAO_INQUIRY_URL,
  MANUAL_EXTRAS,
  MANUAL_STEPS,
  type HelpFaqItem,
  type HelpTab,
} from '../_lib/content'
import * as styles from '../help.css'
import MobileHelp from './MobileHelp/MobileHelp'
import { useIsPhone } from '@/hooks/useIsPhone'

const UPDATE_PREVIEW = 4
const FAQ_PREVIEW = 5

const FAQ_ALL = 'all'

function faqFromQuery(open: string | null): HelpFaqItem | null {
  if (!open) return null
  return FAQ_ITEMS.find((item) => item.id === open) ?? null
}

function groupedFaq(items: readonly HelpFaqItem[]) {
  const groups: { label: string; items: HelpFaqItem[] }[] = []
  for (const item of items) {
    const last = groups[groups.length - 1]
    if (last?.label === item.groupLabel) last.items.push(item)
    else groups.push({ label: item.groupLabel, items: [item] })
  }
  return groups
}

function readTab(value: string | null): HelpTab {
  if (value === 'manual' || value === 'faq' || value === 'updates' || value === 'notices') return value
  return 'all'
}

function monthDay(value: string): string {
  const date = parseISO(value)
  if (Number.isNaN(date.getTime())) return ''
  return format(date, 'MM.dd')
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
                {notice.items.length > 0 ? (
                  <HelpAccordionPanel open={open}>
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
                  </HelpAccordionPanel>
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

function FaqRows({
  items,
  faqId,
  onToggle,
}: {
  items: readonly HelpFaqItem[]
  faqId: string | null
  onToggle: (id: string) => void
}) {
  return (
    <>
      {items.map((item) => {
        const open = faqId === item.id
        return (
          <div key={item.id} className={styles.faqBlock}>
            <button
              type="button"
              className={styles.faqHit}
              aria-expanded={open}
              onClick={() => onToggle(item.id)}
            >
              <span className={styles.qMark}>Q</span>
              <span className={styles.faqQuestion}>{item.question}</span>
              <span className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}>
                <ChevronDown width={18} height={18} />
              </span>
            </button>
            <HelpAccordionPanel open={open}>
              <div className={styles.faqAnswerMotion}>
                <div className={styles.answer}>
                  <p className={styles.answerText}>{item.answer}</p>
                  {item.table ? (
                    <div className={styles.planTableWrap}>
                      <table className={styles.planTable}>
                        <thead>
                          <tr>
                            {item.table.headers.map((header) => (
                              <th key={header} className={styles.planTh} scope="col">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {item.table.rows.map((row) => (
                            <tr key={row[0]}>
                              {row.map((cell, cellIndex) => (
                                <td key={`${row[0]}-${cellIndex}`} className={styles.planTd}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </div>
              </div>
            </HelpAccordionPanel>
          </div>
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
  const isPhone = useIsPhone()
  const params = useSearchParams()
  const tab = readTab(params.get('tab'))
  const { barRef, ready } = useTabIndicator(tab)
  const { viewTab, panelMotionClass } = useTabPanelMotion(tab)
  const openRaw = Number(params.get('open'))
  const openId = Number.isInteger(openRaw) && openRaw > 0 ? openRaw : null
  const tour = useTutorial()
  const addToast = useToastStore((s) => s.addToast)
  const opened = faqFromQuery(params.get('open'))
  const [faqId, setFaqId] = useState<string | null>(opened?.id ?? null)
  const [faqGroupId, setFaqGroupId] = useState(opened?.groupId ?? FAQ_ALL)

  useEffect(() => {
    const next = faqFromQuery(params.get('open'))
    if (tab !== 'faq' || !next) return
    setFaqId(next.id)
    setFaqGroupId(next.groupId)
  }, [params, tab])
  const [feedbackOpen, setFeedbackOpen] = useState(false)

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

  const show = (section: Exclude<HelpTab, 'all'>) => viewTab === 'all' || viewTab === section
  const { viewTab: faqView, panelMotionClass: faqMotionClass } = useTabPanelMotion(faqGroupId)

  const goTab = (next: HelpTab) => {
    router.push(next === 'all' ? '/help' : `/help?tab=${next}`)
  }

  const panelClass = panelMotionClass ? `${styles.mainColumn} ${panelMotionClass}` : styles.mainColumn

  const openExtra = async (item: (typeof MANUAL_EXTRAS)[number]) => {
    if (!tour.ready) return
    if (tour.status !== 'completed') {
      addToast({ variant: 'warning', message: '처음 가이드를 끝낸 뒤에 볼 수 있어요.' })
      return
    }
    let href = item.href
    if (item.screen === 'student') {
      try {
        const listed = await studentService.getStudents()
        const target = listed.data.find((student) => !student.locked) ?? listed.data[0]
        if (!target) {
          addToast({ variant: 'error', message: '등록된 학생이 없어요.' })
          return
        }
        href = `/students/${target.id}`
      } catch {
        addToast({ variant: 'error', message: '학생 목록을 불러오지 못했어요.' })
        return
      }
    }
    if (!href) return
    tour.replay(item.screen)
    router.push(href)
  }

  if (isPhone == null) return null
  if (isPhone) {
    return (
      <MobileHelp
        tab={tab}
        openId={openId}
        focusFaq={opened?.id ?? null}
        notices={noticesQuery}
        updates={updatesQuery}
        faqId={faqId}
        faqGroupId={faqGroupId}
        onTab={(next) => router.replace(next === 'all' ? '/help' : `/help?tab=${next}`, { scroll: false })}
        onFaq={setFaqId}
        onFaqGroup={setFaqGroupId}
        onExtra={(item) => void openExtra(item)}
      />
    )
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>도움말 · 소식</h1>
        <div className={styles.tabsBar}>
          <div className={`${styles.tabs} ${tabBarMotion}`} role="tablist" ref={barRef}>
            {HELP_TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                className={styles.tab}
                data-active={tab === item.id ? 'true' : 'false'}
                data-tab-active={tab === item.id ? 'true' : 'false'}
                aria-selected={tab === item.id}
                onClick={() => goTab(item.id)}
              >
                {item.label}
              </button>
            ))}
            <TabIndicator ready={ready} />
          </div>
        </div>
      </header>

      <div className={styles.below}>
        <div className={styles.layout}>
          <div className={panelClass}>
            {show('notices') ? (
              <section className={`${styles.card} ${styles.noticeCard}`}>
                <div className={styles.sectionHead}>
                  <h2 className={styles.sectionTitle}>공지</h2>
                  {viewTab === 'all' ? (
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
                  <NoticeRows notices={noticesQuery.data ?? []} focusId={viewTab === 'notices' ? openId : null} />
                )}
              </section>
            ) : null}

            {show('updates') ? (
              <section className={styles.card}>
                <div className={styles.sectionHead}>
                  <h2 className={styles.sectionTitle}>업데이트 소식</h2>
                  {viewTab === 'all' ? (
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
                    focusId={viewTab === 'updates' ? openId : null}
                    notices={
                      viewTab === 'all'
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
                {viewTab === 'manual'
                  ? MANUAL_EXTRAS.map((item) => (
                      <button
                        key={item.screen}
                        type="button"
                        className={styles.manualRow}
                        disabled={!tour.ready}
                        onClick={() => void openExtra(item)}
                      >
                        <span className={styles.stepLabel}>기타</span>
                        <span className={styles.updateCopy}>
                          <span className={styles.updateTitle}>{item.title}</span>
                          <span className={styles.updateSub}>{item.body}</span>
                        </span>
                        <span className={styles.chevron}>
                          <ChevronRight width={18} height={18} />
                        </span>
                      </button>
                    ))
                  : null}
              </section>
            ) : null}

            {show('faq') ? (
              <section className={styles.card}>
                <div className={styles.sectionHead}>
                  <h2 className={styles.sectionTitle}>자주 묻는 질문</h2>
                  {viewTab === 'all' ? (
                    <button
                      type="button"
                      className={styles.seeAll}
                      onClick={() => {
                        setFaqGroupId(FAQ_ALL)
                        setFaqId(null)
                        goTab('faq')
                      }}
                    >
                      전체 보기
                    </button>
                  ) : null}
                </div>
                {viewTab === 'faq' ? (
                  <div className={styles.faqFilters} role="tablist" aria-label="질문 유형">
                    <button
                      type="button"
                      role="tab"
                      className={styles.faqFilter}
                      data-active={faqGroupId === FAQ_ALL ? 'true' : 'false'}
                      aria-selected={faqGroupId === FAQ_ALL}
                      onClick={() => {
                        setFaqGroupId(FAQ_ALL)
                        setFaqId(null)
                      }}
                    >
                      전체
                    </button>
                    {FAQ_GROUPS.map((group) => {
                      const selected = faqGroupId === group.id
                      return (
                        <button
                          key={group.id}
                          type="button"
                          role="tab"
                          className={styles.faqFilter}
                          data-active={selected ? 'true' : 'false'}
                          aria-selected={selected}
                          onClick={() => {
                            setFaqGroupId(group.id)
                            setFaqId(null)
                          }}
                        >
                          {group.label}
                        </button>
                      )
                    })}
                  </div>
                ) : null}
                <div className={faqMotionClass || undefined}>
                  {viewTab === 'faq' && faqView === FAQ_ALL ? (
                    groupedFaq(FAQ_ITEMS).map((group, index) => (
                      <div key={group.label}>
                        <h3 className={index === 0 ? `${styles.faqGroup} ${styles.faqGroupLead}` : styles.faqGroup}>
                          {group.label}
                        </h3>
                        <FaqRows
                          items={group.items}
                          faqId={faqId}
                          onToggle={(id) => setFaqId(faqId === id ? null : id)}
                        />
                      </div>
                    ))
                  ) : (
                    <FaqRows
                      items={
                        viewTab === 'all'
                          ? FAQ_ITEMS.slice(0, FAQ_PREVIEW)
                          : FAQ_ITEMS.filter((item) => item.groupId === faqView)
                      }
                      faqId={faqId}
                      onToggle={(id) => setFaqId(faqId === id ? null : id)}
                    />
                  )}
                </div>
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

      <FeedbackModal isOpen={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </div>
  )
}
