import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'

export const chips = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '6px',
  marginTop: '18px',
})

export const chip = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  padding: '8px 15px 8px 11px',
  borderRadius: '999px',
  border: '1px solid #E4E6EC',
  background: colors.white,
  color: colors.gray900,
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  selectors: {
    '&:hover': {
      background: colors.gray50,
    },
    '&:active': {
      background: colors.gray100,
    },
  },
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
})

export const glyph = style({
  position: 'relative',
  width: '24px',
  height: '24px',
  flexShrink: 0,
})

export const glyphImg = style({
  position: 'absolute',
  display: 'block',
  maxWidth: 'none',
  selectors: {
    '[data-icon="lesson"] &': { left: '1.44px', top: '1.38px' },
    '[data-icon="notice"] &': { left: '1.1px', top: '2.1px' },
    '[data-icon="sent"] &': { left: '0.92px', top: '3.23px' },
    '[data-icon="student"] &': { left: '5.27px', top: '1.38px' },
  },
})

export const card = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: '22px',
  padding: '24px',
  borderRadius: '14px',
  background: 'linear-gradient(90deg, #3B51CC 0%, #5A73E8 100%)',
  overflow: 'hidden',
})

export const title = style({
  margin: 0,
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  color: colors.white,
})

export const meta = style({
  margin: '4px 0 0',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: 'rgba(255, 255, 255, 0.7)',
})

export const metaCount = style({
  fontWeight: 700,
})

export const empty = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 500,
  color: 'rgba(255, 255, 255, 0.85)',
})

export const scroller = style({
  display: 'flex',
  gap: '12px',
  overflowX: 'auto',
  scrollbarWidth: 'none',
  selectors: {
    '&::-webkit-scrollbar': { display: 'none' },
  },
})

export const task = style({
  flex: '1 1 0',
  minWidth: 0,
  height: '142px',
  borderRadius: '12px',
  background: colors.white,
  boxShadow: '0 2px 10px rgba(20, 30, 70, 0.05)',
  padding: '10px 14px',
  display: 'flex',
  flexDirection: 'column',
  gap: '7px',
  overflow: 'hidden',
  textDecoration: 'none',
  color: 'inherit',
  selectors: {
    '[data-paged="true"] &': {
      flex: '0 0 calc((100% - 24px) / 3)',
    },
    '&:is(a):hover': {
      background: colors.gray50,
    },
    '&:is(a):active': {
      background: colors.gray100,
    },
  },
})

export const cardTop = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px',
})

export const subject = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray500,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

export const badge = style({
  flexShrink: 0,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.primary500,
  background: colors.primary50,
  borderRadius: '999px',
  padding: '3px 8px',
})

export const cardTitle = style({
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  color: colors.gray900,
})

export const cardBody = style({
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.16px',
  color: colors.gray900,
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
})

export const next = style({
  position: 'absolute',
  right: '12px',
  top: '139px',
  width: '37px',
  height: '37px',
  borderRadius: '90px',
  border: 'none',
  background: colors.white,
  boxShadow: '0 0 3.3px rgba(124, 124, 124, 0.35)',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  paddingLeft: '3px',
  cursor: 'pointer',
  color: colors.gray700,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
    '&:active': {
      backgroundColor: colors.gray100,
    },
  },
})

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
  background: 'rgba(255, 255, 255, 0.45)',
  cursor: 'pointer',
  selectors: {
    '&[data-active="true"]': {
      width: '15px',
      background: colors.white,
    },
  },
})
