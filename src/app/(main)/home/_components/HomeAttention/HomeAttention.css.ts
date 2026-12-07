import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'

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
  selectors: {
    '&[data-wrap="true"]': {
      flexWrap: 'wrap',
      rowGap: '8px',
    },
  },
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
    '[data-wrap="true"] &': {
      flex: '0 0 25%',
      boxSizing: 'border-box',
    },
    '[data-wrap="true"] &:nth-child(4n + 1)': {
      borderLeft: 'none',
      paddingLeft: '12px',
    },
  },
})

export const more = style({
  alignSelf: 'center',
  border: 'none',
  background: 'transparent',
  padding: '4px 8px',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.primary500,
  cursor: 'pointer',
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

export const headline = style({
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  color: colors.gray900,
})

export const detail = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray500,
})
