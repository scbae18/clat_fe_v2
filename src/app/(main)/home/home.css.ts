import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'

const figmaWide = 'screen and (min-width: 1280px)'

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
    [figmaWide]: {
      width: 'calc(100% + 96px)',
      marginLeft: '-48px',
      marginRight: '-48px',
    },
  },
})

export const board = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 17fr) minmax(0, 824fr) minmax(0, 15fr) minmax(0, 344fr)',
  alignItems: 'start',
  '@media': {
    [media.tablet]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const column = style({
  gridColumn: '2',
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  minWidth: 0,
  '@media': {
    [media.tablet]: {
      gridColumn: 'auto',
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
