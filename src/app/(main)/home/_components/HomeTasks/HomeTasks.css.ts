import { keyframes, style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'

const shimmerSweep = keyframes({
  '0%, 4.167%': { transform: 'translateX(-70px)' },
  '50%': { transform: 'translateX(calc(100% + 70px))' },
  '50.417%': { transform: 'translateX(-70px)' },
  '95.833%, 100%': { transform: 'translateX(calc(100% + 70px))' },
})

const fadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
})

const fadeOut = keyframes({
  from: { opacity: 1 },
  to: { opacity: 0 },
})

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

export const srOnly = style({
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
})

export const stage = style({
  position: 'relative',
})

export const stageBusy = style({
  minHeight: '142px',
})

export const overlay = style({
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
})

export const fadeEnter = style({
  animation: `${fadeIn} 0.2s ease-out both`,
})

export const fadeLeave = style({
  animation: `${fadeOut} 0.2s ease-out both`,
})

export const skeletonCard = style({
  position: 'relative',
})

export const skeletonSubject = style({
  display: 'block',
  width: '72px',
  height: '14px',
  borderRadius: '7px',
  background: colors.gray50,
})

export const skeletonBadge = style({
  display: 'block',
  width: '36px',
  height: '22px',
  borderRadius: '999px',
  background: colors.gray50,
  flexShrink: 0,
})

export const skeletonTitle = style({
  display: 'block',
  width: '88px',
  height: '18px',
  borderRadius: '9px',
  background: colors.gray50,
})

export const skeletonBody = style({
  display: 'block',
  width: '88px',
  height: '9px',
  borderRadius: '4.5px',
  background: colors.gray50,
})

export const skeletonBodyShort = style({
  display: 'block',
  width: '64px',
  height: '9px',
  borderRadius: '4.5px',
  background: colors.gray50,
})

export const shimmerTrack = style({
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  animation: `${shimmerSweep} 2.4s linear infinite`,
  selectors: {
    [`${skeletonCard}:nth-child(2) &`]: {
      animationDelay: '80ms',
    },
    [`${skeletonCard}:nth-child(3) &`]: {
      animationDelay: '160ms',
    },
  },
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      display: 'none',
    },
  },
})

export const shimmer = style({
  display: 'block',
  width: '70px',
  height: '100%',
  background: 'linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.75) 50%, rgba(255, 255, 255, 0) 100%)',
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
