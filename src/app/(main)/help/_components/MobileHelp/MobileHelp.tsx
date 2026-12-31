'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { format, parseISO } from 'date-fns'
import FeedbackModal from '@/components/help/FeedbackModal/FeedbackModal'
import { MobileAppBar, MobileChip, MobileSmallButton } from '@/components/mobile/MobileKit'
import { MobileIcon } from '@/components/mobile/MobileUi'
import * as kit from '@/components/mobile/MobileKit.css'
import { business, legalLinks } from '@/content/legal/business'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import { useMobileBack } from '@/hooks/useMobileBack'
import { resolveNoticeImageUrl, type UpdateNotice } from '@/lib/whatsNew'
import type { HelpNotice } from '@/services/helpCenter'
import { FAQ_GROUPS, FAQ_ITEMS, HELP_TABS, KAKAO_INQUIRY_URL, MANUAL_EXTRAS, MANUAL_STEPS, type HelpFaqItem, type HelpTab } from '../../_lib/content'
import HelpAccordionPanel from '../HelpAccordionPanel/HelpAccordionPanel'
import * as styles from './MobileHelp.css'

const UPDATE_PREVIEW = 4
const FAQ_PREVIEW = 5
const FAQ_ALL = 'all'

interface Loaded<T> {
  data?: T[]
  isLoading: boolean
  isError: boolean
}

function monthDay(value: string): string {
  const date = parseISO(value)
  return Number.isNaN(date.getTime()) ? '' : format(date, 'MM.dd')
}

function Chevron({ open = false }: { open?: boolean }) {
  return <MobileIcon name={open ? 'chevron-down-sub' : 'chevron-right-sub'} size={16} />
}

function Panel({ title, onMore, loose = false, children }: { title?: string; onMore?: () => void; loose?: boolean; children: ReactNode }) {
  return (
    <section className={styles.panel} data-gap={loose ? 'md' : undefined} aria-label={title}>
      {title ? (
        <div className={styles.head}>
          <h2 className={styles.title}>{title}</h2>
          {onMore ? (
            <button type="button" className={styles.more} aria-label={`${title} 전체 보기`} onClick={onMore}>
              전체 보기
              <Chevron />
            </button>
          ) : null}
        </div>
      ) : null}
      {children}
    </section>
  )
}

function useFocused(focusId: number | null | undefined) {
  const [openId, setOpenId] = useState<number | null>(focusId ?? null)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (focusId) setOpenId(focusId)
  }, [focusId])
  useScrollToFocus(ref, focusId)
  return { openId, ref, toggle: (id: number) => setOpenId((current) => (current === id ? null : id)) }
}

function useScrollToFocus(ref: { current: HTMLDivElement | null }, focus: string | number | null | undefined) {
  useEffect(() => {
    if (!focus) return
    const target = ref.current?.querySelector<HTMLElement>(`[data-row="${CSS.escape(String(focus))}"]`)
    if (target && target.getBoundingClientRect().top > window.innerHeight * 0.5) target.scrollIntoView({ block: 'start' })
  }, [ref, focus])
}

function NoticeRows({ notices, focusId }: { notices: HelpNotice[]; focusId: number | null }) {
  const { openId, ref, toggle } = useFocused(focusId)
  if (notices.length === 0) return <p className={kit.empty}>등록된 공지가 없어요.</p>
  return (
    <div ref={ref}>
      {notices.map((notice) => {
        const hasBody = notice.body.trim().length > 0
        const open = hasBody && openId === notice.id
        return (
          <div key={notice.id} className={styles.block} data-row={notice.id}>
            <button
              type="button"
              className={styles.hit}
              disabled={!hasBody}
              aria-expanded={hasBody ? open : undefined}
              onClick={() => toggle(notice.id)}
            >
              {notice.pinned ? (
                <span className={styles.pin}>
                  고정
                  <span className={styles.pinBar} aria-hidden />
                </span>
              ) : null}
              <span className={styles.grow}>{notice.title}</span>
              {notice.pinned ? null : <span className={styles.caption}>{monthDay(notice.created_at)}</span>}
              {hasBody ? <Chevron open={open} /> : null}
            </button>
            {hasBody ? (
              <HelpAccordionPanel open={open}>
                <div className={styles.answerWrap}>
                  <div className={styles.answer}>
                    <p className={styles.pre}>{notice.body}</p>
                  </div>
                </div>
              </HelpAccordionPanel>
            ) : null}
          </div>
        )
      })}
    </div>
  )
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
  const { openId, ref, toggle } = useFocused(focusId)
  if (notices.length === 0) return <p className={kit.empty}>아직 등록된 업데이트가 없어요.</p>
  return (
    <div ref={ref}>
      {notices.map((notice) => {
        const hasItems = notice.items.length > 0
        const open = hasItems && openId === notice.id
        return (
          <div key={notice.id} className={styles.block} data-row={notice.id}>
            <button
              type="button"
              className={styles.hit}
              data-kind="update"
              disabled={!hasItems}
              aria-expanded={hasItems ? open : undefined}
              onClick={() => toggle(notice.id)}
            >
              <span className={styles.date}>{monthDay(notice.created_at)}</span>
              <span className={styles.copy}>
                <span className={styles.strong}>{notice.title}</span>
                {notice.subtitle ? <span className={styles.caption}>{notice.subtitle}</span> : null}
              </span>
              {hasItems ? <Chevron open={open} /> : null}
            </button>
            {hasItems ? (
              <HelpAccordionPanel open={open}>
                <div className={styles.detailWrap}>
                  <div className={styles.detail}>
                    {notice.items.map((item, index) => (
                      <div key={`${item.title}-${index}`} className={styles.detailItem}>
                        <span className={styles.index}>{index + 1}</span>
                        <div className={styles.copy}>
                          {item.title ? <p className={styles.strong}>{item.title}</p> : null}
                          {item.description ? <p className={styles.detailText}>{item.description}</p> : null}
                          {item.image_url ? <UpdateImage src={resolveNoticeImageUrl(item.image_url)} alt={item.title} /> : null}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </HelpAccordionPanel>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}

function Updates({ query, limit, focusId }: { query: Loaded<UpdateNotice>; limit?: number; focusId?: number | null }) {
  if (query.isLoading) return <p className={kit.empty}>업데이트 소식을 불러오는 중…</p>
  if (query.isError) return <p className={kit.empty}>업데이트 소식을 불러오지 못했어요.</p>
  const notices = query.data ?? []
  return <UpdateRows notices={limit ? notices.slice(0, limit) : notices} focusId={focusId} />
}

function FaqRows({ items, faqId, onToggle }: { items: readonly HelpFaqItem[]; faqId: string | null; onToggle: (id: string) => void }) {
  return (
    <>
      {items.map((item) => {
        const open = faqId === item.id
        return (
          <div key={item.id} className={styles.block} data-row={item.id}>
            <button type="button" className={styles.hit} data-kind="faq" aria-expanded={open} onClick={() => onToggle(item.id)}>
              <span className={styles.mark}>Q</span>
              <span className={`${styles.grow} ${styles.strong}`}>{item.question}</span>
              <Chevron open={open} />
            </button>
            <HelpAccordionPanel open={open}>
              <div className={styles.answerWrap}>
                <div className={styles.answer}>
                  <p>{item.answer}</p>
                  {item.table ? (
                    <div className={styles.tableList} role="list" aria-label={item.table.headers[0]}>
                      {item.table.rows.map((cells) => (
                        <div key={cells[0]} className={styles.tableCard} role="listitem">
                          <p className={styles.strong}>{cells[0]}</p>
                          {cells.slice(1).map((cell, index) => (
                            <dl key={index} className={styles.tableLine}>
                              <dt className={styles.tableKey}>{item.table?.headers[index + 1]}</dt>
                              <dd className={styles.tableValue}>{cell}</dd>
                            </dl>
                          ))}
                        </div>
                      ))}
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

function ManualRow({
  label,
  title,
  body,
  minutes,
  disabled,
  onClick,
}: {
  label: string
  title: string
  body: string
  minutes?: number
  disabled: boolean
  onClick: () => void
}) {
  return (
    <button type="button" className={styles.hit} data-kind="manual" disabled={disabled} onClick={onClick}>
      <span className={styles.step}>{label}</span>
      <span className={styles.copy}>
        <span className={styles.strong}>{title}</span>
        <span className={styles.caption}>{body}</span>
      </span>
      {minutes ? <span className={styles.caption}>{`${minutes}분`}</span> : null}
      <Chevron />
    </button>
  )
}

function centerInRow(list: HTMLElement | null, selector: string) {
  const target = list?.querySelector<HTMLElement>(selector)
  if (!list || !target) return
  const offset = target.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft
  list.scrollTo({ left: offset - (list.clientWidth - target.offsetWidth) / 2 })
}

export default function MobileHelp({
  tab,
  openId,
  focusFaq,
  notices,
  updates,
  faqId,
  faqGroupId,
  onTab,
  onFaq,
  onFaqGroup,
  onExtra,
}: {
  tab: HelpTab
  openId: number | null
  focusFaq: string | null
  notices: Loaded<HelpNotice>
  updates: Loaded<UpdateNotice>
  faqId: string | null
  faqGroupId: string
  onTab: (tab: HelpTab) => void
  onFaq: (id: string | null) => void
  onFaqGroup: (id: string) => void
  onExtra: (item: (typeof MANUAL_EXTRAS)[number]) => void
}) {
  const back = useMobileBack()
  const tour = useTutorial()
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const tabsRef = useRef<HTMLDivElement>(null)
  const filtersRef = useRef<HTMLDivElement>(null)
  const faqRef = useRef<HTMLDivElement>(null)

  useEffect(() => centerInRow(tabsRef.current, '[aria-selected="true"]'), [tab])
  useEffect(() => centerInRow(filtersRef.current, '[aria-pressed="true"]'), [tab, faqGroupId])
  useScrollToFocus(faqRef, tab === 'faq' ? focusFaq : null)

  const all = tab === 'all'
  const show = (section: HelpTab) => all || tab === section
  const go = (next: HelpTab) => {
    window.scrollTo(0, 0)
    onTab(next)
  }
  const more = (next: HelpTab) => (all ? () => go(next) : undefined)
  const pickGroup = (id: string) => {
    onFaqGroup(id)
    onFaq(null)
  }
  const toggleFaq = (id: string) => onFaq(faqId === id ? null : id)

  return (
    <div className={kit.page}>
      <MobileAppBar title="도움말 · 소식" onBack={back} />
      <div className={styles.body}>
        <div className={styles.tabs} role="tablist" aria-label="도움말 분류" ref={tabsRef}>
          {HELP_TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              className={styles.tab}
              aria-selected={tab === item.id}
              onClick={() => go(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className={styles.main}>
          <div className={styles.panels} key={tab}>
            {show('notices') ? (
              <Panel title="공지" onMore={more('notices')}>
                {notices.isLoading ? (
                  <p className={kit.empty}>공지를 불러오는 중…</p>
                ) : notices.isError ? (
                  <p className={kit.empty}>공지를 불러오지 못했어요.</p>
                ) : (
                  <NoticeRows notices={notices.data ?? []} focusId={all ? null : openId} />
                )}
              </Panel>
            ) : null}

            {show('updates') ? (
              <Panel title="업데이트 소식" onMore={more('updates')}>
                <Updates query={updates} limit={all ? UPDATE_PREVIEW : undefined} focusId={all ? null : openId} />
              </Panel>
            ) : null}

            {show('manual') ? (
              <Panel title="사용 매뉴얼" loose>
                <div className={styles.start}>
                  <div className={styles.copy}>
                    <p className={styles.kicker}>처음이라면 여기부터</p>
                    <p className={styles.startTitle}>연습 데이터로 처음부터 끝까지</p>
                  </div>
                  <MobileSmallButton compact onClick={tour.startGuide} disabled={!tour.ready}>
                    가이드 시작
                  </MobileSmallButton>
                </div>
                {MANUAL_STEPS.map((item) => (
                  <ManualRow
                    key={item.label}
                    label={item.label}
                    title={item.title}
                    body={item.body}
                    minutes={item.minutes}
                    disabled={!tour.ready}
                    onClick={() => tour.focusStep(item.focus)}
                  />
                ))}
                {all
                  ? null
                  : MANUAL_EXTRAS.map((item) => (
                      <ManualRow
                        key={item.screen}
                        label="기타"
                        title={item.title}
                        body={item.body}
                        disabled={!tour.ready}
                        onClick={() => onExtra(item)}
                      />
                    ))}
              </Panel>
            ) : null}

            {show('faq') ? (
              <Panel
                title="자주 묻는 질문"
                onMore={
                  all
                    ? () => {
                        pickGroup(FAQ_ALL)
                        go('faq')
                      }
                    : undefined
                }
              >
                {all ? null : (
                  <div className={styles.filters} role="group" aria-label="질문 유형" ref={filtersRef}>
                    <MobileChip on={faqGroupId === FAQ_ALL} onClick={() => pickGroup(FAQ_ALL)}>
                      전체
                    </MobileChip>
                    {FAQ_GROUPS.map((group) => (
                      <MobileChip key={group.id} on={faqGroupId === group.id} onClick={() => pickGroup(group.id)}>
                        {group.label}
                      </MobileChip>
                    ))}
                  </div>
                )}
                <div ref={faqRef}>
                  {all ? (
                    <FaqRows items={FAQ_ITEMS.slice(0, FAQ_PREVIEW)} faqId={faqId} onToggle={toggleFaq} />
                  ) : faqGroupId === FAQ_ALL ? (
                    FAQ_GROUPS.map((group) => {
                      const items = FAQ_ITEMS.filter((item) => item.groupId === group.id)
                      if (items.length === 0) return null
                      return (
                        <div key={group.id} className={styles.group}>
                          <h3 className={styles.groupTitle}>{group.label}</h3>
                          <FaqRows items={items} faqId={faqId} onToggle={toggleFaq} />
                        </div>
                      )
                    })
                  ) : (
                    <FaqRows items={FAQ_ITEMS.filter((item) => item.groupId === faqGroupId)} faqId={faqId} onToggle={toggleFaq} />
                  )}
                </div>
              </Panel>
            ) : null}

            <section className={styles.panel} aria-label="문의">
              <div className={styles.contact}>
                <div className={styles.copy}>
                  <h2 className={styles.startTitle}>해결이 안 되시나요?</h2>
                  <p className={styles.contactText}>카카오톡 채널로 문의하시면 클랫 팀이 직접 답변드려요.</p>
                </div>
                <div className={styles.contactActions}>
                  <a href={KAKAO_INQUIRY_URL} target="_blank" rel="noreferrer" className={styles.kakao}>
                    카카오톡으로 문의하기
                  </a>
                </div>
              </div>
              <div className={styles.contact}>
                <div className={styles.copy}>
                  <h2 className={styles.startTitle}>원하는 기능이 있나요?</h2>
                  <p className={styles.contactText}>
                    테스터 의견은 빠르게 반영해요.
                    <br />
                    불편했던 점도 편하게 남겨주세요.
                  </p>
                </div>
                <div className={styles.contactActions}>
                  <MobileSmallButton tone="gray" full onClick={() => setFeedbackOpen(true)}>
                    의견 보내기
                  </MobileSmallButton>
                </div>
              </div>
            </section>
          </div>

          <footer className={styles.footer}>
            <nav className={styles.links} aria-label="하단 메뉴">
              <span className={styles.brand}>{business.name}</span>
              {legalLinks.map((item) => (
                <Link key={item.id} href={item.href} className={styles.link}>
                  {item.label}
                </Link>
              ))}
              <button type="button" className={styles.link} onClick={() => go('all')}>
                도움말 센터
              </button>
            </nav>
            <p>{`상호 ${business.name}, 사업자등록번호 ${business.registrationNumber}, 문의 ${business.phone}`}</p>
            <p>{`© 2026 ${business.name}. All rights reserved.`}</p>
          </footer>
        </div>
      </div>
      <FeedbackModal isOpen={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </div>
  )
}

export function MobileUpdateArchive({ query }: { query: Loaded<UpdateNotice> }) {
  const router = useRouter()
  return (
    <div className={kit.page}>
      <MobileAppBar title="업데이트 소식" onBack={() => router.replace('/help?tab=updates')} />
      <div className={styles.body}>
        <Panel>
          <Updates query={query} />
        </Panel>
      </div>
    </div>
  )
}
