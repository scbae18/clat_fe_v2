'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import * as styles from './FeedbackWriting.css'

const LINE_REVEAL_S = 0.6
const LEAVE_MS = 100
const DOT_CYCLE_S = 1.2
const DOT_STAGGER_S = 0.1
const DOT_TIMES = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 1]
const DOT_EASE = ['easeOut', 'easeIn', 'linear', 'easeOut', 'easeIn', 'linear'] as const

export function splitFeedbackLines(text: string): string[] {
  const trimmed = text.trim()
  if (!trimmed) return []
  const paragraphs = trimmed
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
  if (paragraphs.length > 1) return paragraphs
  const sentences = trimmed
    .split(/(?<=[.!?。]|다\.|요\.)\s+/)
    .map((part) => part.trim())
    .filter(Boolean)
  return sentences.length > 1 ? sentences : [trimmed]
}

interface FeedbackWritingProps {
  identity: string
  status: 'ready' | 'pending' | 'failed'
  text: string | null
  fallback: string
  textClassName: string
}

export default function FeedbackWriting({
  identity,
  status,
  text,
  fallback,
  textClassName,
}: FeedbackWritingProps) {
  const reduceMotion = useReducedMotion()
  const [phase, setPhase] = useState<'writing' | 'leaving' | 'reveal' | 'static'>(
    status === 'pending' ? 'writing' : 'static',
  )
  const [visibleCount, setVisibleCount] = useState(0)
  const wasPendingRef = useRef(status === 'pending')
  const identityRef = useRef(identity)
  const lines = useMemo(() => splitFeedbackLines(text ?? ''), [text])
  const textClass = `${textClassName} ${styles.blockTextStyle}`

  useEffect(() => {
    if (identityRef.current !== identity) {
      identityRef.current = identity
      wasPendingRef.current = status === 'pending'
      setVisibleCount(0)
      setPhase(status === 'pending' ? 'writing' : 'static')
      return
    }

    if (status === 'pending') {
      wasPendingRef.current = true
      setVisibleCount(0)
      setPhase('writing')
      return
    }

    if (wasPendingRef.current && status === 'ready' && text) {
      wasPendingRef.current = false
      if (reduceMotion) {
        setPhase('static')
        return
      }
      setPhase('leaving')
      const timerId = window.setTimeout(() => {
        setVisibleCount(1)
        setPhase('reveal')
      }, LEAVE_MS)
      return () => window.clearTimeout(timerId)
    }

    wasPendingRef.current = false
    setPhase('static')
  }, [identity, reduceMotion, status, text])

  if (status === 'pending' || phase === 'writing' || phase === 'leaving') {
    return (
      <div
        className={`${styles.writingStyle}${phase === 'leaving' ? ` ${styles.writingLeaveStyle}` : ''}`}
        aria-live="polite"
      >
        <div className={styles.typingRowStyle}>
          {[0, 1, 2].map((index) => (
            <motion.span
              key={index}
              className={styles.dotStyle}
              animate={reduceMotion ? { y: 0 } : { y: [0, -4, 0, 0, -4, 0, 0] }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      duration: DOT_CYCLE_S,
                      times: [...DOT_TIMES],
                      ease: [...DOT_EASE],
                      repeat: Infinity,
                      delay: index * DOT_STAGGER_S,
                    }
              }
            />
          ))}
          <span className={styles.typingLabelStyle}>피드백 쓰는 중…</span>
        </div>
        <span className={`${styles.skeletonStyle} ${styles.skeletonWideStyle}`} />
        <span className={`${styles.skeletonStyle} ${styles.skeletonMidStyle}`} />
        <span className={`${styles.skeletonStyle} ${styles.skeletonShortStyle}`} />
      </div>
    )
  }

  if (phase === 'reveal' && lines.length > 0) {
    return (
      <div className={styles.linesStyle} aria-live="polite">
        {lines.slice(0, visibleCount).map((line, index) => (
          <motion.div
            key={`${identity}-${index}-${line}`}
            className={styles.lineClipStyle}
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            animate={{ clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: LINE_REVEAL_S, ease: 'linear' }}
            onAnimationComplete={() => {
              if (index !== visibleCount - 1) return
              if (visibleCount < lines.length) {
                setVisibleCount((count) => count + 1)
                return
              }
              setPhase('static')
            }}
          >
            <span className={textClass}>{line}</span>
          </motion.div>
        ))}
      </div>
    )
  }

  return <span className={textClass}>{text?.trim() ? text : fallback}</span>
}
