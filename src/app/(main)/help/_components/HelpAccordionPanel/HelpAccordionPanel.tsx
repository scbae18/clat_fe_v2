'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import * as styles from './HelpAccordionPanel.css'

const OPEN_S = 0.22
const CLOSE_S = 0.18

interface HelpAccordionPanelProps {
  open: boolean
  children: ReactNode
}

export default function HelpAccordionPanel({ open, children }: HelpAccordionPanelProps) {
  const reduceMotion = useReducedMotion()
  const [clip, setClip] = useState(!open)

  useEffect(() => {
    if (!open || reduceMotion) setClip(!open)
  }, [open, reduceMotion])

  return (
    <motion.div
      className={clip ? styles.panelClip : styles.panel}
      initial={false}
      animate={{ height: open ? 'auto' : 0 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : open
            ? { duration: OPEN_S, ease: 'easeOut' }
            : { duration: CLOSE_S, ease: 'easeIn' }
      }
      aria-hidden={!open}
      inert={!open ? true : undefined}
      onAnimationComplete={() => {
        if (open) setClip(false)
      }}
    >
      {children}
    </motion.div>
  )
}
