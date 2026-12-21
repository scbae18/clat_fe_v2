import { keyframes, style } from '@vanilla-extract/css'

const spin = keyframes({
  from: { transform: 'rotate(0deg)' },
  to: { transform: 'rotate(360deg)' },
})

export const iconSlotStyle = style({
  position: 'relative',
  width: '20px',
  height: '20px',
  flexShrink: 0,
})

export const iconLayerStyle = style({
  position: 'absolute',
  inset: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})

export const spinnerWrapStyle = style({
  display: 'flex',
  width: '100%',
  height: '100%',
  alignItems: 'center',
  justifyContent: 'center',
})

export const spinnerSpinStyle = style({
  animation: `${spin} 0.99s linear infinite`,
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animation: 'none',
    },
  },
})
