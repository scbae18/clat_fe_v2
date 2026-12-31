'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { buttonRecipe } from '@/components/common/Button/Button.css'
import SaveIcon from '@/assets/icons/icon-save.svg'
import SaveSpinnerIcon from '@/assets/icons/icon-save-spinner.svg'
import SaveCheckIcon from '@/assets/icons/icon-save-check.svg'
import { MobilePillButton } from '@/components/mobile/MobileKit'
import * as styles from './LessonSaveButton.css'

const ICON_FADE_S = 0.1
const SAVE_ICON_IN_S = 0.15
const CHECK_SCALE_S = 0.2
const CHECK_HOLD_MS = 900
const ICON_EASE = [0.5, 0, 0.5, 1] as const

type SavePhase = 'idle' | 'saving' | 'saved'

interface LessonSaveButtonProps {
  hasUnsavedChanges: boolean
  onSave: () => Promise<boolean>
  mobile?: boolean
}

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export default function LessonSaveButton({ hasUnsavedChanges, onSave, mobile = false }: LessonSaveButtonProps) {
  const reduceMotion = useReducedMotion()
  const [phase, setPhase] = useState<SavePhase>('idle')
  const phaseRef = useRef<SavePhase>('idle')
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  const setSavePhase = (next: SavePhase) => {
    phaseRef.current = next
    if (mountedRef.current) setPhase(next)
  }

  const handleClick = async () => {
    if (phaseRef.current !== 'idle') return

    if (!hasUnsavedChanges) {
      await onSave()
      return
    }

    setSavePhase('saving')
    const saved = await onSave()
    if (!mountedRef.current) return

    if (!saved) {
      setSavePhase('idle')
      return
    }

    setSavePhase('saved')
    await wait(reduceMotion ? 0 : CHECK_HOLD_MS)
    if (!mountedRef.current) return
    setSavePhase('idle')
  }

  const fade = (duration: number) =>
    reduceMotion ? { duration: 0 } : { duration, ease: ICON_EASE }

  if (mobile) {
    return (
      <MobilePillButton onClick={() => void handleClick()} aria-busy={phase === 'saving'}>
        {phase === 'saving' ? '저장 중' : phase === 'saved' ? '저장됨' : '저장'}
      </MobilePillButton>
    )
  }

  return (
    <motion.button
      type="button"
      className={buttonRecipe({ variant: 'primary', size: 'sm' })}
      onClick={() => void handleClick()}
      aria-busy={phase === 'saving'}
      data-save-phase={phase}
      whileTap={reduceMotion || phase !== 'idle' ? undefined : { scale: 0.96 }}
      transition={{ duration: 0.1, ease: 'easeOut' }}
    >
      <span className={styles.iconSlotStyle} aria-hidden>
        <motion.span
          className={styles.iconLayerStyle}
          initial={false}
          animate={{ opacity: phase === 'idle' ? 1 : 0 }}
          transition={fade(phase === 'idle' ? SAVE_ICON_IN_S : ICON_FADE_S)}
        >
          <SaveIcon width={20} height={20} />
        </motion.span>
        <motion.span
          className={styles.iconLayerStyle}
          initial={false}
          animate={{ opacity: phase === 'saving' ? 1 : 0 }}
          transition={fade(ICON_FADE_S)}
        >
          <span
            className={`${styles.spinnerWrapStyle}${phase === 'saving' && !reduceMotion ? ` ${styles.spinnerSpinStyle}` : ''}`}
          >
            <SaveSpinnerIcon width={20} height={20} />
          </span>
        </motion.span>
        <motion.span
          className={styles.iconLayerStyle}
          initial={false}
          animate={{
            opacity: phase === 'saved' ? 1 : 0,
            scale: phase === 'saved' || reduceMotion ? 1 : 0.6,
          }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  opacity: { duration: ICON_FADE_S, ease: ICON_EASE },
                  scale: { duration: CHECK_SCALE_S, ease: 'easeOut' },
                }
          }
        >
          <SaveCheckIcon width={20} height={20} />
        </motion.span>
      </span>
      저장
    </motion.button>
  )
}
