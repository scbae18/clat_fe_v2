'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { COUNT_ROLL_Y, countRollTransition } from './attendanceBarMotion'
import { rollItemStyle, rollValueStyle, rollWrapStyle } from './AttendanceFloatingBar.css'

export default function AttendanceCountRoll({ value }: { value: number }) {
  const reduceMotion = useReducedMotion()
  const previousRef = useRef(value)
  const [pair, setPair] = useState({ from: value, to: value, rolling: false })

  useEffect(() => {
    if (previousRef.current === value) return
    const from = previousRef.current
    previousRef.current = value
    if (reduceMotion) {
      setPair({ from: value, to: value, rolling: false })
      return
    }
    setPair({ from, to: value, rolling: true })
  }, [reduceMotion, value])

  if (reduceMotion || !pair.rolling) {
    return <p className={rollValueStyle}>{value}</p>
  }

  const goingUp = pair.to >= pair.from

  return (
    <div className={rollWrapStyle}>
      <motion.p
        className={rollItemStyle}
        initial={{ y: 0 }}
        animate={{ y: goingUp ? -COUNT_ROLL_Y : COUNT_ROLL_Y }}
        transition={countRollTransition}
      >
        {pair.from}
      </motion.p>
      <motion.p
        className={rollItemStyle}
        initial={{ y: goingUp ? COUNT_ROLL_Y : -COUNT_ROLL_Y }}
        animate={{ y: 0 }}
        transition={countRollTransition}
        onAnimationComplete={() => setPair({ from: pair.to, to: pair.to, rolling: false })}
      >
        {pair.to}
      </motion.p>
    </div>
  )
}
