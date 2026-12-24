import type { Transition } from 'framer-motion'

export const KEY_PRESS_SCALE = 0.94
export const keyPressTransition: Transition = { type: 'tween', duration: 0.1, ease: 'easeOut' }

export const digitPopInitial = { opacity: 0, scale: 1.15 }
export const digitPopAnimate = { opacity: 1, scale: 1 }
export const digitPopTransition: Transition = {
  opacity: { type: 'tween', duration: 0.05, ease: [0.5, 0, 0.5, 1] },
  scale: { type: 'tween', duration: 0.15, ease: 'easeOut' },
}

export const errorShakeX = [0, -8, 8, -8, 8, -4, 0]
export const errorShakeTransition: Transition = {
  type: 'tween',
  duration: 0.3,
  times: [0, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6, 1],
  ease: [
    [0.5, 0, 0.5, 1],
    [0.5, 0, 0.5, 1],
    [0.5, 0, 0.5, 1],
    [0.5, 0, 0.5, 1],
    [0.5, 0, 0.5, 1],
    [0.5, 0, 0.5, 1],
  ],
}

export const errorColorTransition: Transition = { type: 'tween', duration: 0.1, ease: 'easeOut' }
export const errorTextTransition: Transition = { type: 'tween', duration: 0.2, ease: 'easeOut' }

export const successDimTransition: Transition = { type: 'tween', duration: 0.22, ease: 'easeOut' }
export const successExitTransition: Transition = { type: 'tween', duration: 0.16, ease: 'easeIn' }
export const successCardInitial = { opacity: 0, y: 16 }
export const successCardAnimate = { opacity: 1, y: 0 }
export const successCardExit = { opacity: 0, y: 0 }
export const successCardTransition: Transition = { type: 'tween', duration: 0.22, ease: 'easeOut' }
export const successIconTransition: Transition = { type: 'tween', duration: 0.2, ease: 'easeOut' }
export const successCheckTransition: Transition = { type: 'tween', duration: 0.3, ease: 'easeOut' }
