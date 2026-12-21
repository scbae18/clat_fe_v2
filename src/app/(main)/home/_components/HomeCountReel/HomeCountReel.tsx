'use client'

import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { digitStyle, reelStyle, sizerStyle, srOnlyStyle, trackStyle } from './HomeCountReel.css'

const STEP_MS = 150
const STEP_S = STEP_MS / 1000

interface HomeCountReelProps {
  value: number
}

export default function HomeCountReel({ value }: HomeCountReelProps) {
  const reduceMotion = useReducedMotion()
  const target = Math.max(0, Math.floor(value))
  const [step, setStep] = useState(reduceMotion ? target : 0)
  const digits = useMemo(
    () => Array.from({ length: target + 1 }, (_, index) => index),
    [target],
  )

  useEffect(() => {
    if (reduceMotion) {
      setStep(target)
      return
    }

    const timerId = window.setInterval(() => {
      setStep((current) => {
        if (current === target) {
          window.clearInterval(timerId)
          return current
        }
        const next = current < target ? current + 1 : current - 1
        if (next === target) window.clearInterval(timerId)
        return next
      })
    }, STEP_MS)

    return () => window.clearInterval(timerId)
  }, [reduceMotion, target])

  if (reduceMotion) {
    return <span>{target}</span>
  }

  return (
    <span className={reelStyle}>
      <span className={srOnlyStyle}>{target}</span>
      <span className={sizerStyle} aria-hidden="true">
        {target}
      </span>
      <motion.span
        className={trackStyle}
        aria-hidden="true"
        initial={false}
        animate={{ y: `${(-step * 100) / digits.length}%` }}
        transition={{ duration: STEP_S, ease: 'easeOut' }}
      >
        {digits.map((digit) => (
          <span key={digit} className={digitStyle}>
            {digit}
          </span>
        ))}
      </motion.span>
    </span>
  )
}
