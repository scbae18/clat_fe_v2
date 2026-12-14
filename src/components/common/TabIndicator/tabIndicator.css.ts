import { keyframes, style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'

const tabEnter = keyframes({
  from: { opacity: 0, transform: 'translateY(8px)' },
  to: { opacity: 1, transform: 'translateY(0)' },
})

export const tabBarMotion = style({
  position: 'relative',
})

export const tabIndicator = style({
  position: 'absolute',
  left: 'var(--tab-x, 0px)',
  bottom: 0,
  width: 'var(--tab-w, 0px)',
  height: '2px',
  backgroundColor: colors.primary500,
  pointerEvents: 'none',
  opacity: 0,
  selectors: {
    '&[data-ready="true"]': {
      opacity: 1,
      transition:
        'left 280ms cubic-bezier(0.22, 1, 0.36, 1), width 280ms cubic-bezier(0.22, 1, 0.36, 1)',
    },
  },
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
})

export const tabPanelLeave = style({
  opacity: 0,
  transform: 'translateY(6px)',
  pointerEvents: 'none',
  transition: 'opacity 160ms ease, transform 160ms ease',
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
})

export const tabPanelEnter = style({
  animation: `${tabEnter} 220ms cubic-bezier(0.22, 1, 0.36, 1)`,
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animation: 'none',
    },
  },
})
