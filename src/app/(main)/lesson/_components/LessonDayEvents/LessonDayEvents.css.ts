import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'

export const wrap = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '14px',
  marginTop: '11px',
  marginBottom: '33px',
})

export const header = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
})

export const toggle = style({
  display: 'flex',
  alignItems: 'center',
  gap: 0,
  padding: 0,
  border: 'none',
  background: 'none',
  cursor: 'pointer',
  color: colors.gray900,
})

export const heading = style({
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  color: colors.gray900,
  whiteSpace: 'nowrap',
})

export const chevron = style({
  width: '16px',
  height: '16px',
  flexShrink: 0,
  color: colors.gray900,
})

export const chevronOpen = style({
  transform: 'rotate(180deg)',
})

export const count = style({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '2px 8px',
  borderRadius: '999px',
  backgroundColor: colors.primary50,
  color: colors.primary500,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  whiteSpace: 'nowrap',
})

export const doneMeta = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray500,
  whiteSpace: 'nowrap',
})

export const list = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
  gap: '12px',
  width: '100%',
  margin: 0,
  padding: 0,
})

const cardBase = {
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  boxSizing: 'border-box',
  width: '100%',
  height: '108px',
  padding: '18px 20px',
  borderRadius: '14px',
  overflow: 'hidden',
  textAlign: 'left',
  cursor: 'pointer',
  font: 'inherit',
} as const

export const card = style({
  ...cardBase,
  backgroundColor: colors.white,
  border: `1px solid ${colors.gray75}`,
  boxShadow: `0 2px 8px color-mix(in srgb, ${colors.gray900} 5%, transparent)`,
})

export const cardDone = style({
  ...cardBase,
  backgroundColor: colors.gray50,
  border: 'none',
  boxShadow: 'none',
})

export const item = style({
  display: 'flex',
  flex: '0 0 267px',
  width: '267px',
  maxWidth: '100%',
  '@media': {
    [media.phone]: {
      flex: '1 1 100%',
      width: '100%',
    },
  },
})

export const top = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '10px',
  width: '100%',
  minWidth: 0,
})

export const check = style({
  display: 'block',
  width: '16px',
  height: '16px',
  marginTop: '2px',
  flexShrink: 0,
})

export const checkOff = style({
  color: colors.gray200,
})

export const checkOn = style({
  color: colors.primary500,
})

export const title = style({
  flex: '1 1 auto',
  minWidth: 0,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray900,
  wordBreak: 'break-word',
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
})

export const titleDone = style({
  color: colors.gray500,
})

export const tag = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxSizing: 'border-box',
  maxWidth: '100%',
  height: '23px',
  padding: '0 8px',
  borderRadius: '4px',
  backgroundColor: colors.white,
  color: colors.gray700,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
})

export const error = style({
  margin: 0,
})
