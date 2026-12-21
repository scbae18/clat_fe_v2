import { globalStyle, style } from '@vanilla-extract/css'
import { cardGridResponsive } from '@/styles/tokens/grid'
import { media } from '@/styles/tokens/breakpoints'

export const gridStyle = style({
  ...cardGridResponsive,
  marginTop: 0,
  '@media': {
    [media.tablet]: { gridTemplateColumns: 'repeat(2, 1fr)' },
    [media.phone]: {
      gridTemplateColumns: 'repeat(1, 1fr)',
      marginTop: 0,
    },
  },
})

export const cardSlotStyle = style({
  minWidth: 0,
  height: '100%',
  transformOrigin: '50% 50%',
})

globalStyle(`${cardSlotStyle} > *`, {
  width: '100%',
  height: '100%',
})

export const cardExitStyle = style({
  opacity: 0,
  transform: 'scale(0.9)',
  pointerEvents: 'none',
  transition: 'opacity 180ms ease-in, transform 180ms ease-in',
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
})
