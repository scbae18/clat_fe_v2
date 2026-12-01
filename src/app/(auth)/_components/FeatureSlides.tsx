'use client'

import { useEffect, useState } from 'react'
import {
  panelDotsStyle,
  panelOrbBottomStyle,
  panelOrbTopStyle,
  panelTileOutlineStyle,
  panelTileStyle,
} from '../auth.css'
import {
  aiBadgeStyle,
  aiCardStyle,
  aiPreviewStyle,
  aiToastStyle,
  bodyStyle,
  chipRowStyle,
  chipStyle,
  feedbackBoxStyle,
  feedbackLabelStyle,
  frameStyle,
  homePhoneStyle,
  homePreviewStyle,
  homeToastStyle,
  indicatorActiveStyle,
  indicatorDotStyle,
  indicatorStyle,
  memoBoxStyle,
  memoLabelStyle,
  memoTextStyle,
  parentNoticeStyle,
  parentPastStyle,
  parentSideStyle,
  parentTodayStyle,
  parentToastStyle,
  panelChromeStyle,
  slideStageStyle,
  slideStyle,
  slideTrackInstantStyle,
  slideTrackPosition,
  slideTrackStyle,
  titleLineStyle,
  titleStyle,
  toastBodyStyle,
  toastCopyStyle,
  toastIconStyle,
  toastStyle,
  toastTitleStyle,
} from './feature-slides.css'

const SLIDE_COUNT = 3
const SLIDE_MS = 5000
const SLIDE_TRANSITION_MS = 600

const SLIDE_LABELS = ['수업 기록과 알림', 'AI 조교', '학습 대시보드'] as const

function Indicator({
  active,
  onSelect,
}: {
  active: 0 | 1 | 2
  onSelect: (index: 0 | 1 | 2) => void
}) {
  return (
    <div className={indicatorStyle}>
      {SLIDE_LABELS.map((label, dot) => (
        <button
          key={label}
          type="button"
          className={dot === active ? `${indicatorDotStyle} ${indicatorActiveStyle}` : indicatorDotStyle}
          aria-label={label}
          aria-current={dot === active ? 'true' : undefined}
          onClick={() => onSelect(dot as 0 | 1 | 2)}
        />
      ))}
    </div>
  )
}

function HomeSlide({ hidden }: { hidden: boolean }) {
  return (
    <section className={slideStyle} aria-hidden={hidden}>
      <div className={`${frameStyle} ${homePreviewStyle}`}>
        <img src="/images/auth/slides/home-preview.png" alt="" />
      </div>
      <div className={`${frameStyle} ${homePhoneStyle}`}>
        <img src="/images/auth/slides/home-phone.png" alt="" />
      </div>
      <div className={`${toastStyle} ${homeToastStyle}`}>
        <img src="/images/auth/slides/clat-icon.png" alt="" className={toastIconStyle} />
        <div className={toastCopyStyle}>
          <p className={toastTitleStyle}>알림톡을 보냈어요</p>
          <p className={toastBodyStyle}>오늘 수업 내용이 학부모님께 전달됐어요</p>
        </div>
      </div>
      <h2 className={titleStyle}>
        <span className={titleLineStyle}>수업 기록부터 학부모 알림까지,</span>
        <span className={titleLineStyle}>한 곳에서</span>
      </h2>
      <p className={bodyStyle}>
        수업 내용을 입력하면 알림톡으로 학부모님께 바로 전달되고,
        <br />
        학부모님은 학습 대시보드에서 아이의 수업을 확인할 수 있어요.
      </p>
    </section>
  )
}

function AiSlide({ hidden }: { hidden: boolean }) {
  return (
    <section className={slideStyle} aria-hidden={hidden}>
      <div className={`${frameStyle} ${aiPreviewStyle}`}>
        <img src="/images/auth/slides/ai-settings.png" alt="" />
      </div>
      <div className={aiCardStyle}>
        <div className={memoBoxStyle}>
          <p className={memoLabelStyle}>적어 둔 메모</p>
          <p className={memoTextStyle}>열심히 함. 극한 개념 잘 잡아감. 이번 주 과제 빠짐없이</p>
        </div>
        <p className={feedbackLabelStyle}>AI 조교가 다듬은 피드백</p>
        <div className={feedbackBoxStyle}>
          <p className={memoTextStyle}>
            오늘도 열심히 해주었어요! 극한 개념을 잘 잡아가고 있어서 보기 좋았어요. 이번 주 과제도 빠짐없이
            풀어오면 다음 시간에 훨씬 수월할 거예요.
          </p>
        </div>
        <div className={chipRowStyle}>
          <span className={chipStyle}>다듬기</span>
          <span className={chipStyle}>따뜻하고 친근하게</span>
        </div>
      </div>
      <div className={`${toastStyle} ${aiToastStyle}`}>
        <span className={aiBadgeStyle}>AI</span>
        <div className={toastCopyStyle}>
          <p className={toastTitleStyle}>AI가 피드백을 다듬었어요</p>
          <p className={toastBodyStyle}>적어 둔 메모를 선생님 말투로 정리해요</p>
        </div>
      </div>
      <h2 className={titleStyle}>
        <span className={titleLineStyle}>학생별 피드백은</span>
        <span className={titleLineStyle}>AI 조교가 다듬어요</span>
      </h2>
      <p className={bodyStyle}>
        피드백 방식과 톤만 정해 두면, 적어 둔 메모를 선생님 말투로 다듬어
        <br />
        알림톡에 담아요. 없는 내용은 보태지 않아요.
      </p>
    </section>
  )
}

function ParentSlide({ hidden }: { hidden: boolean }) {
  return (
    <section className={slideStyle} aria-hidden={hidden}>
      <div className={`${frameStyle} ${parentSideStyle} ${parentPastStyle}`}>
        <img src="/images/auth/slides/parent-past.png" alt="" />
      </div>
      <div className={`${frameStyle} ${parentSideStyle} ${parentNoticeStyle}`}>
        <img src="/images/auth/slides/parent-notice.png" alt="" />
      </div>
      <div className={`${frameStyle} ${parentSideStyle} ${parentTodayStyle}`}>
        <img src="/images/auth/slides/parent-today.png" alt="" />
      </div>
      <div className={`${toastStyle} ${parentToastStyle}`}>
        <img src="/images/auth/slides/clat-icon.png" alt="" className={toastIconStyle} />
        <div className={toastCopyStyle}>
          <p className={toastTitleStyle}>학습 대시보드 보기</p>
          <p className={toastBodyStyle}>알림톡 버튼으로 바로 열려요</p>
        </div>
      </div>
      <h2 className={titleStyle}>
        <span className={titleLineStyle}>학부모님은</span>
        <span className={titleLineStyle}>학습 대시보드로 확인해요</span>
      </h2>
      <p className={bodyStyle}>
        알림톡의 학습 대시보드 보기 버튼을 누르면 이번 수업 결과와
        <br />
        지난 수업 기록, 공지를 휴대폰에서 바로 확인할 수 있어요.
      </p>
    </section>
  )
}

export default function FeatureSlides() {
  const [index, setIndex] = useState(0)
  const [animate, setAnimate] = useState(true)
  const [resetKey, setResetKey] = useState(0)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const timer = window.setInterval(() => {
      setAnimate(!motion.matches)
      setIndex((current) => current + 1)
    }, SLIDE_MS)
    return () => window.clearInterval(timer)
  }, [resetKey])

  const selectSlide = (next: 0 | 1 | 2) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setAnimate(!reduce)
    setIndex(next)
    setResetKey((key) => key + 1)
  }

  useEffect(() => {
    if (index !== SLIDE_COUNT) return
    const timer = window.setTimeout(() => {
      setAnimate(false)
      setIndex(0)
    }, SLIDE_TRANSITION_MS)
    return () => window.clearTimeout(timer)
  }, [index])

  useEffect(() => {
    if (animate || index !== 0) return
    const frame = window.requestAnimationFrame(() => setAnimate(true))
    return () => window.cancelAnimationFrame(frame)
  }, [animate, index])

  const position = index as 0 | 1 | 2 | 3

  return (
    <div className={slideStageStyle}>
      <div className={panelChromeStyle}>
        <span className={panelOrbTopStyle} />
        <span className={panelOrbBottomStyle} />
        <span className={panelTileStyle} />
        <span className={panelTileOutlineStyle} />
        <span className={panelDotsStyle} />
      </div>
      <div className={`${slideTrackStyle} ${slideTrackPosition[position]} ${animate ? '' : slideTrackInstantStyle}`}>
        <HomeSlide hidden={index !== 0} />
        <AiSlide hidden={index !== 1} />
        <ParentSlide hidden={index !== 2} />
        <HomeSlide hidden />
      </div>
      <Indicator active={index === SLIDE_COUNT ? 0 : (index as 0 | 1 | 2)} onSelect={selectSlide} />
    </div>
  )
}
