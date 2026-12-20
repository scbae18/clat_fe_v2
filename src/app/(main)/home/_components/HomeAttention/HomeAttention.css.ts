import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'

export const card = style({
  background: colors.white,
  borderRadius: '14px',
  padding: '24px',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
})

export const head = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
})

export const title = style({
  margin: 0,
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  color: colors.gray900,
})

export const count = style({
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  color: colors.primary500,
})

export const empty = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 500,
  color: colors.gray500,
})

export const row = style({
  position: 'relative',
})

export const scroller = style({
  display: 'flex',
  alignItems: 'stretch',
  overflow: 'hidden',
})

export const person = style({
  flex: '1 1 0',
  minWidth: 0,
  padding: '8px 16px',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  textDecoration: 'none',
  color: 'inherit',
  borderLeft: `1px solid ${colors.gray75}`,
  selectors: {
    '&:first-child': { borderLeft: 'none', paddingLeft: '12px' },
    '[data-paged="true"] &': {
      flex: '0 0 calc(100% / 3)',
    },
    '&:hover': {
      background: colors.gray50,
    },
    '&:active': {
      background: colors.gray100,
    },
  },
})

const arrow = style({
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  width: '37px',
  height: '37px',
  borderRadius: '90px',
  border: `1px solid ${colors.gray75}`,
  background: colors.white,
  boxShadow: '0 2px 8px rgba(54, 55, 68, 0.12)',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  color: colors.gray700,
  zIndex: 1,
  opacity: 0,
  pointerEvents: 'none',
  transition: 'opacity 120ms ease',
  '@media': {
    [media.phone]: {
      opacity: 1,
      pointerEvents: 'auto',
      width: '44px',
      height: '44px',
    },
  },
  selectors: {
    [`${card}:hover &, ${card}:focus-within &`]: {
      opacity: 1,
      pointerEvents: 'auto',
    },
    '&:hover': {
      backgroundColor: colors.gray50,
    },
    '&:active': {
      backgroundColor: colors.gray100,
    },
  },
})

export const prev = style([
  arrow,
  {
    left: '-8px',
    paddingRight: '3px',
    '@media': {
      [media.phone]: {
        left: '4px',
      },
    },
  },
])

export const next = style([
  arrow,
  {
    right: '-8px',
    paddingLeft: '3px',
    '@media': {
      [media.phone]: {
        right: '4px',
      },
    },
  },
])

export const pager = style({
  display: 'flex',
  justifyContent: 'center',
  gap: '5px',
})

export const pagerDot = style({
  width: '5px',
  height: '5px',
  border: 'none',
  padding: 0,
  borderRadius: '100px',
  background: colors.gray200,
  cursor: 'pointer',
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '44px',
      height: '44px',
      background: 'transparent',
      selectors: {
        '&::after': {
          content: '""',
          width: '5px',
          height: '5px',
          borderRadius: '100px',
          background: colors.gray200,
        },
        '&[data-active="true"]': {
          width: '44px',
          background: 'transparent',
        },
        '&[data-active="true"]::after': {
          width: '15px',
          background: colors.primary500,
        },
      },
    },
  },
  selectors: {
    '&[data-active="true"]': {
      width: '15px',
      background: colors.primary500,
    },
  },
})

export const who = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  minWidth: 0,
})

export const avatar = style({
  width: '32px',
  height: '32px',
  borderRadius: '16px',
  background: '#7888E6',
  color: colors.white,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  fontSize: '14px',
  fontWeight: 700,
  letterSpacing: '-0.14px',
})

export const whoText = style({
  minWidth: 0,
  display: 'flex',
  alignItems: 'center',
  gap: '2px',
  flexWrap: 'wrap',
})

export const name = style({
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray900,
})

export const today = style({
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  color: colors.primary500,
  background: colors.primary50,
  borderRadius: '999px',
  padding: '1px 6px',
})

export const className = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray500,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

export const copy = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  minWidth: 0,
})

export const headline = style({
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  color: colors.gray900,
})

export const detail = style({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray500,
})

export const open = style({
  marginTop: 'auto',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.primary500,
})
