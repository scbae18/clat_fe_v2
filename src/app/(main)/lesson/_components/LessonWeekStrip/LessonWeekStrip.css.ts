import { style } from '@vanilla-extract/css'
import { media } from '@/styles/tokens/breakpoints'

export const viewportStyle = style({
  position: 'relative',
  overflow: 'hidden',
})

export const incomingSlideStyle = style({
  position: 'relative',
  width: '100%',
})

export const outgoingSlideStyle = style({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  pointerEvents: 'none',
})

export const dateGridStyle = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(7, 1fr)',
  gap: '12px',
  '@media': {
    [media.phone]: {
      display: 'flex',
      gap: '6px',
      overflow: 'visible',
    },
  },
})
