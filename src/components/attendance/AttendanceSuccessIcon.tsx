'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { colors } from '@/styles/tokens/colors'
import { successCheckTransition, successIconTransition } from './attendanceKioskMotion'
import { successIconMotionStyle } from './AttendanceKioskScreen.css'

export default function AttendanceSuccessIcon() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={successIconMotionStyle}
      initial={reduceMotion ? false : { scale: 0.6 }}
      animate={{ scale: 1 }}
      transition={reduceMotion ? { duration: 0 } : successIconTransition}
    >
      <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden>
        <circle cx="36" cy="36" r="36" fill={colors.primary100} />
        <circle cx="36" cy="36" r="25.5" fill={colors.primary500} />
        <motion.path
          d="M25.5 36.375L32.625 43.5L46.5 29.625"
          stroke={colors.white}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          initial={reduceMotion ? false : { strokeDasharray: '0 1', strokeDashoffset: 0 }}
          animate={{ strokeDasharray: '1 1', strokeDashoffset: 0 }}
          transition={reduceMotion ? { duration: 0 } : successCheckTransition}
        />
      </svg>
    </motion.div>
  )
}
