'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'
import TicketBg from '@/assets/images/benefit/ticket-bg.svg'
import CheckCircleIcon from '@/assets/images/benefit/check-circle.svg'
import Sparkle14 from '@/assets/images/benefit/sparkle-14.svg'
import Sparkle10 from '@/assets/images/benefit/sparkle-10.svg'
import Sparkle8 from '@/assets/images/benefit/sparkle-8.svg'
import CloseIcon from '@/assets/images/benefit/close.svg'
import { easeOut } from '@/lib/motion-presets'
import * as styles from './BenefitNoticeModal.css'

const PAGE_MS = 3000
const SLIDE_TRANSITION = { duration: 0.38, ease: easeOut }

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0.35,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 0.35,
  }),
}

type BenefitNoticeModalProps = {
  isOpen: boolean
  months: number
  onClose: () => void
  onNeverShow: () => void
  onUseTicket: () => void
}

export default function BenefitNoticeModal({
  isOpen,
  months,
  onClose,
  onNeverShow,
  onUseTicket,
}: BenefitNoticeModalProps) {
  const [page, setPage] = useState(0)
  const [direction, setDirection] = useState(1)
  const reduceMotion = useReducedMotion()

  const goToPage = (next: number, nextDirection: number) => {
    if (next === page) return
    setDirection(nextDirection)
    setPage(next)
  }

  useEffect(() => {
    if (!isOpen) {
      setPage(0)
      setDirection(1)
      return
    }
    const timer = window.setTimeout(() => {
      setDirection(1)
      setPage((current) => (current === 0 ? 1 : 0))
    }, PAGE_MS)
    return () => window.clearTimeout(timer)
  }, [isOpen, page])

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="promo" overlay="dim" dialogClassName={styles.dialog}>
      <div className={styles.root}>
        <div className={styles.hero}>
          <div className={styles.pager} role="tablist" aria-label="이용권 안내 페이지">
            <button
              type="button"
              role="tab"
              aria-selected={page === 0}
              aria-label="1페이지"
              className={`${styles.dot}${page === 0 ? ` ${styles.dotActive}` : ''}`}
              onClick={() => goToPage(0, -1)}
            />
            <button
              type="button"
              role="tab"
              aria-selected={page === 1}
              aria-label="2페이지"
              className={`${styles.dot}${page === 1 ? ` ${styles.dotActive}` : ''}`}
              onClick={() => goToPage(1, 1)}
            />
          </div>

          <div className={styles.slideViewport}>
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={page}
                className={styles.slidePage}
                custom={direction}
                variants={reduceMotion ? undefined : slideVariants}
                initial={reduceMotion ? false : 'enter'}
                animate={reduceMotion ? undefined : 'center'}
                exit={reduceMotion ? undefined : 'exit'}
                transition={SLIDE_TRANSITION}
              >
                {page === 0 ? (
                  <>
                    <div className={styles.heading}>
                      <p className={styles.eyebrow}>12월 28일 업데이트</p>
                      <h2 className={styles.title}>
                        테스터 선생님께
                        <br />
                        무료 이용권을 드렸어요
                      </h2>
                    </div>
                    <div className={styles.visualSlot}>
                      <div className={styles.illustration} aria-hidden>
                        <div className={styles.backCard} />
                        <div className={styles.ticketWrap}>
                          <div className={styles.ticket}>
                            <TicketBg className={styles.ticketBg} />
                            <div className={styles.ticketDash} />
                            <div className={styles.ticketBody}>
                              <p className={styles.ticketBrand}>CLAT</p>
                              <div className={styles.ticketGapSm} />
                              <p className={styles.ticketMonths}>{months}개월 무료</p>
                              <p className={styles.ticketCaption}>학원 강사 행정 자동화 AI</p>
                              <div className={styles.ticketGapLg} />
                              <div className={styles.ticketBenefit}>
                                <span className={styles.ticketBenefitMuted}>테스터 혜택</span>
                                <span className={styles.ticketBenefitBrand}>무료 이용권</span>
                                <span className={styles.ticketBenefitMuted}>지급</span>
                              </div>
                            </div>
                            <div className={styles.ticketStub}>
                              <CheckCircleIcon className={styles.ticketCheck} />
                              <p className={styles.ticketStubLabel}>지급 완료</p>
                            </div>
                          </div>
                        </div>
                        <Sparkle14 className={`${styles.sparkle} ${styles.sparkleA}`} />
                        <Sparkle10 className={`${styles.sparkle} ${styles.sparkleB}`} />
                        <Sparkle14 className={`${styles.sparkle} ${styles.sparkleC}`} />
                        <Sparkle8 className={`${styles.sparkle} ${styles.sparkleD}`} />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className={styles.heading}>
                      <p className={styles.eyebrow}>12월 28일 업데이트</p>
                      <h2 className={styles.title}>
                        카드만 등록하면
                        <br />
                        이용권이 바로 적용돼요
                      </h2>
                    </div>
                    <div className={styles.visualSlot}>
                      <ol className={styles.steps}>
                        <li className={styles.step}>
                          <span className={styles.stepNum}>1</span>
                          <span className={`${styles.stepText} ${styles.stepTextTight}`}>
                            <span className={styles.stepStrong}>내정보 {'>'} 요금제 변경</span>
                            <span className={styles.stepMuted}>으로 이동</span>
                          </span>
                        </li>
                        <li className={styles.step}>
                          <span className={styles.stepNum}>2</span>
                          <span className={styles.stepText}>
                            <span className={styles.stepStrong}>원하는 요금제</span>
                            <span className={styles.stepMuted}>선택</span>
                          </span>
                        </li>
                        <li className={styles.step}>
                          <span className={styles.stepNum}>3</span>
                          <span className={styles.stepText}>
                            <span className={styles.stepStrong}>카드 등록</span>
                            <span className={styles.stepMuted}>→ 무료 이용권 자동 적용</span>
                          </span>
                        </li>
                      </ol>
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className={`${styles.bottom} ${styles.phonePad}`}>
          <div className={styles.notice}>
            <p className={styles.noticeText}>
              무료 기간이 끝나면 선택한 요금제로 자동 결제돼요.
              <br />
              원하지 않으면 결제 예정일 전에 내정보에서 해지해 주세요.
            </p>
          </div>
          <Button variant="primary" size="lg" fullWidth className={styles.cta} onClick={onUseTicket}>
            요금제 선택하고 이용권 쓰기
          </Button>
          <button type="button" className={styles.neverShow} onClick={onNeverShow}>
            다시 보지 않기
          </button>
        </div>

        <button type="button" className={styles.closeButton} aria-label="닫기" onClick={onClose}>
          <CloseIcon className={styles.closeIcon} />
        </button>
      </div>
    </Modal>
  )
}
