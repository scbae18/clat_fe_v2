import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'

export const card = style({
  background: colors.white,
  border: '1px solid #EDEDF2',
  borderRadius: '16px',
  padding: '24px',
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
})

export const title = style({
  margin: 0,
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  color: colors.gray900,
})

export const days = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
  gap: '8px',
  alignItems: 'stretch',
  '@media': {
    [media.phone]: {
      display: 'flex',
      overflowX: 'auto',
    },
  },
})

export const day = style({
  minHeight: '120px',
  borderRadius: '12px',
  background: colors.gray50,
  border: '1px solid transparent',
  padding: '12px',
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  '@media': {
    [media.phone]: {
      flex: '0 0 108px',
    },
  },
  selectors: {
    '&[data-today="true"]': {
      background: colors.primary50,
      borderColor: colors.primary300,
      boxShadow: `0 0 4px ${colors.primary100}`,
    },
  },
})

export const dayHead = style({
  display: 'flex',
  alignItems: 'baseline',
  gap: '6px',
})

export const date = style({
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.16px',
  color: colors.gray900,
  selectors: {
    [`${day}[data-today="true"] &`]: {
      color: colors.primary500,
    },
  },
})

export const weekday = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray500,
  selectors: {
    [`${day}[data-today="true"] &`]: {
      color: colors.primary500,
    },
  },
})

export const chips = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

export const chip = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '23px',
  padding: '0 8px',
  borderRadius: '4px',
  background: colors.white,
  color: colors.gray700,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  textDecoration: 'none',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  selectors: {
    '&:hover': {
      background: colors.gray50,
    },
    '&:active': {
      background: colors.gray100,
    },
  },
})
