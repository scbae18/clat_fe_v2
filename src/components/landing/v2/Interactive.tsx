'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { INSTAGRAM_URL, KAKAO_URL, plans, reviewsRowA, reviewsRowB, whySlides, yearlyPerMonth, yearlyTotal } from './content'
import { faqGroups } from './faq'
import * as s from './landing.css'

export function Why() {
  const [index, setIndex] = useState(0)
  const slide = whySlides[index]
  const prev = whySlides[(index + whySlides.length - 1) % whySlides.length]
  const next = whySlides[(index + 1) % whySlides.length]

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) return
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % whySlides.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [index])

  return (
    <section className={s.why} id="features" aria-labelledby="why-title">
      <div className={s.whyIntro}>
        <p className={`${s.eyebrow} ${s.whyLabel}`}>왜 클랫인가요</p>
        <h2 id="why-title" className={s.whyTitle}>
          <span>많은 선생님들이</span>
          <span>클랫을 선택하는 이유</span>
        </h2>
      </div>
      <div className={s.tabs} role="tablist" aria-label="기능">
        {whySlides.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={itemIndex === index}
            className={itemIndex === index ? `${s.tab} ${s.tabOn}` : s.tab}
            onClick={() => setIndex(itemIndex)}
          >
            {item.tab}
          </button>
        ))}
      </div>
      <div className={s.whyStage}>
        <div className={s.whyCanvas}>
          <div className={`${s.peek} ${s.peekLeft}`} aria-hidden="true">
            <img className={s.peekImg} src={prev.image} alt="" width={980} height={480} />
          </div>
          <div className={`${s.peek} ${s.peekRight}`} aria-hidden="true">
            <img className={s.peekImg} src={next.image} alt="" width={980} height={480} />
          </div>
          <div className={s.whyCard}>
            <img key={slide.id} className={s.whyImg} src={slide.image} alt={slide.alt} width={980} height={480} />
          </div>
          <button type="button" className={`${s.arrow} ${s.arrowLeft}`} aria-label="이전 기능" onClick={() => setIndex((value) => (value + whySlides.length - 1) % whySlides.length)}>
            ←
          </button>
          <button type="button" className={`${s.arrow} ${s.arrowRight}`} aria-label="다음 기능" onClick={() => setIndex((value) => (value + 1) % whySlides.length)}>
            →
          </button>
        </div>
      </div>
      <div className={s.caption}>
        <div>
          <h3 className={s.captionTitle}>{slide.title}</h3>
          <div className={s.dots} aria-hidden="true">
            {whySlides.map((item, itemIndex) => (
              <span key={item.id} className={itemIndex === index ? s.dotActive : s.dotIdle} />
            ))}
          </div>
        </div>
        <p className={s.captionBody}>{slide.body}</p>
      </div>
    </section>
  )
}

export function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <section className={s.pricing} id="pricing">
      <h2 className={s.pricingTitle}>작게 시작하고, 필요할 때만 올리세요</h2>
      <div className={s.toggle} role="group" aria-label="결제 주기">
        <button type="button" className={yearly ? s.toggleBtn : `${s.toggleBtn} ${s.toggleOn}`} onClick={() => setYearly(false)}>
          월간 결제
        </button>
        <button type="button" className={yearly ? `${s.toggleBtn} ${s.toggleOn}` : s.toggleBtn} onClick={() => setYearly(true)}>
          연간 결제
        </button>
      </div>
      <div className={s.planBar}>
        {plans.map((plan) => {
          const featured = 'featured' in plan && plan.featured
          const amount = yearly ? yearlyTotal(plan.monthly) : plan.monthly
          const ctaClass = featured ? s.planCtaSolid : plan.monthly === 0 ? s.planCtaFree : s.planCtaOutline
          return (
            <article key={plan.name} className={featured ? `${s.plan} ${s.planFeatured}` : s.plan}>
              <div className={s.planHead}>
                <p className={s.planName}>{plan.name}</p>
                {featured ? <span className={s.planBadge}>추천</span> : null}
              </div>
              <p className={s.planPrice}>
                <span className={s.planAmount}>{amount.toLocaleString('ko-KR')}원</span>
                <span className={s.planUnit}>{yearly ? '/년' : '/월'}</span>
              </p>
              {yearly ? (
                <p className={s.planNote}>{plan.monthly > 0 ? `월 환산 ${yearlyPerMonth(plan.monthly).toLocaleString('ko-KR')}원` : '\u00a0'}</p>
              ) : null}
              <Link href="/signup" className={`${s.planCta} ${ctaClass}`}>
                {plan.cta}
              </Link>
              <hr className={s.planRule} />
              <ul className={s.planFeatures}>
                <li className={s.planFeature}>
                  <img src="/images/landing/icon-users.svg" alt="" width={16} height={16} />
                  {plan.students}
                </li>
                <li className={s.planFeature}>
                  <img src="/images/landing/icon-message.svg" alt="" width={16} height={16} />
                  {plan.messages}
                </li>
                <li className={`${s.planFeature} ${s.planFeatureMuted}`}>
                  <img src="/images/landing/icon-plus.svg" alt="" width={16} height={16} />
                  초과 알림톡 통당 20원
                </li>
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}

type Review = (typeof reviewsRowA)[number] | (typeof reviewsRowB)[number]

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className={s.reviewCard}>
      <p className={s.reviewQuote}>{review.quote}</p>
      <div className={s.author}>
        <span className={s.avatar[review.avatar]}>{review.initial}</span>
        <span>
          <p className={s.authorName[review.nameColor]}>{review.name}</p>
          <p className={s.authorRole}>{review.role}</p>
        </span>
      </div>
    </article>
  )
}

export function Reviews() {
  const rowA = [...reviewsRowA, ...reviewsRowA]
  const rowB = [...reviewsRowB, ...reviewsRowB]
  return (
    <section className={s.reviews} aria-labelledby="review-title">
      <p className={s.reviewKicker}>선생님 후기</p>
      <h2 id="review-title" className={s.reviewTitle}>
        먼저 써 본 선생님들의 이야기
      </h2>
      <p className={s.reviewSub}>클랫을 직접 사용한 선생님들의 후기예요.</p>
      <div className={s.marqueeWrap}>
        <div className={`${s.marqueeFade} ${s.fadeLeft}`} />
        <div className={`${s.marqueeFade} ${s.fadeRight}`} />
        <div className={s.marqueeTrack}>
          {rowA.map((review, index) => (
            <ReviewCard key={`a-${review.name}-${index}`} review={review} />
          ))}
        </div>
        <div className={`${s.marqueeTrack} ${s.marqueeTrackReverse}`}>
          {rowB.map((review, index) => (
            <ReviewCard key={`b-${review.name}-${index}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const [active, setActive] = useState(faqGroups[0].id)
  const [openKey, setOpenKey] = useState<string | null>(null)

  return (
    <section className={s.faq} id="faq">
      <div className={s.faqSide}>
        <p className={s.eyebrow}>FAQ</p>
        <h2 className={s.faqTitle}>자주 묻는 질문</h2>
        <p className={s.faqLead}>클랫은 학원 강사·원장용 수업 기록·학부모 알림톡 웹 서비스다.</p>
        <div className={s.channels}>
          <a className={s.kakaoBtn} href={KAKAO_URL} target="_blank" rel="noreferrer">
            <img src="/images/landing/icon-kakao.svg" alt="" width={20} height={20} />
            카카오톡 채널
          </a>
          <a className={s.instaBtn} href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            <img src="/images/landing/icon-instagram.svg" alt="" width={20} height={20} />
            인스타그램
          </a>
        </div>
      </div>
      <div className={s.faqList}>
        <div className={s.faqTabs} role="tablist" aria-label="질문 유형">
          {faqGroups.map((group) => {
            const selected = active === group.id
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                id={`faq-tab-${group.id}`}
                className={selected ? `${s.faqTab} ${s.faqTabOn}` : s.faqTab}
                aria-selected={selected}
                aria-controls={`faq-panel-${group.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => {
                  setActive(group.id)
                  setOpenKey(null)
                }}
              >
                {group.label}
              </button>
            )
          })}
        </div>
        {faqGroups.map((group) => (
          <div
            key={group.id}
            role="tabpanel"
            id={`faq-panel-${group.id}`}
            aria-labelledby={`faq-tab-${group.id}`}
            hidden={active !== group.id}
          >
            {group.items.map((item, index) => {
              const itemKey = `${group.id}:${index}`
              const expanded = openKey === itemKey
              const answerId = `faq-answer-${group.id}-${index}`
              return (
                <div key={item.q} className={s.faqItem}>
                  <button
                    type="button"
                    className={s.faqQ}
                    aria-expanded={expanded}
                    aria-controls={answerId}
                    onClick={() => setOpenKey(expanded ? null : itemKey)}
                  >
                    {item.q}
                    <span className={s.faqSign}>{expanded ? '−' : '+'}</span>
                  </button>
                  <div id={answerId} className={s.faqAnswer} hidden={!expanded}>
                    <p className={s.faqA}>{item.a}</p>
                    {item.table ? (
                      <div className={s.faqTableWrap}>
                        <table className={s.faqTable}>
                          <thead>
                            <tr>
                              {item.table.headers.map((header) => (
                                <th key={header} className={s.faqTh} scope="col">
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {item.table.rows.map((row) => (
                              <tr key={row[0]}>
                                {row.map((cell, cellIndex) => (
                                  <td key={`${row[0]}-${cellIndex}`} className={s.faqTd}>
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
              )
            })}
          </div>
        ))}
      </div>
    </section>
  )
}
