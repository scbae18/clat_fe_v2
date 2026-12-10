import { globalStyle, style } from '@vanilla-extract/css'
import { media } from '@/styles/tokens/breakpoints'

export const sectionStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
})

globalStyle(`${sectionStyle} input`, {
  '@media': {
    [media.phone]: {
      fontSize: '16px',
      scrollMarginTop: '16px',
      scrollMarginBottom: '35vh',
    },
  },
})