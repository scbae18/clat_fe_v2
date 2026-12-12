import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'

const wide = 'screen and (min-width: 1280px)'

export const pageStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '36px',
  '@media': {
    [media.phone]: {
      gap: '20px',
      wordBreak: 'keep-all',
      overflowWrap: 'break-word',
    },
  },
})

export const board = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: '16px',
  '@media': {
    [wide]: {
      flexDirection: 'row',
      alignItems: 'stretch',
    },
  },
})

export const column = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  minWidth: 0,
  width: '100%',
  '@media': {
    [wide]: {
      flex: '1 1 auto',
      width: 'auto',
      selectors: {
        [`${board}[data-rail="closed"] &`]: {
          flex: '0 0 calc(100% - 360px)',
          width: 'calc(100% - 360px)',
          maxWidth: 'calc(100% - 360px)',
        },
      },
    },
  },
})

export const hero = style({
  marginBottom: '8px',
})

export const heroDate = style({
  margin: 0,
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  color: colors.gray500,
})

export const heroTitle = style({
  margin: '6px 0 0',
  fontSize: '40px',
  fontWeight: 700,
  lineHeight: 1.3,
  letterSpacing: '-0.4px',
  color: colors.gray900,
  '@media': {
    [media.phone]: {
      fontSize: '28px',
    },
  },
})

export const heroCount = style({
  color: colors.primary500,
})
