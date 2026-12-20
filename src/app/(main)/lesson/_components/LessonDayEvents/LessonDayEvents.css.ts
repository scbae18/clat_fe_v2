import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'
import { zIndex } from '@/styles/tokens/zIndex'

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
  justifyContent: 'space-between',
  width: '100%',
})

export const headerLeft = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  minWidth: 0,
})

export const toggle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  padding: '4px 8px',
  border: 'none',
  borderRadius: '6px',
  background: 'none',
  cursor: 'pointer',
  color: colors.gray600,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  whiteSpace: 'nowrap',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
    '&:active': {
      backgroundColor: colors.gray100,
    },
  },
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
  color: colors.gray600,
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
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  boxSizing: 'border-box',
  width: '100%',
  height: '108px',
  padding: '18px 20px',
  borderRadius: '14px',
  overflow: 'visible',
  textAlign: 'left',
  cursor: 'pointer',
  font: 'inherit',
} as const

export const card = style({
  ...cardBase,
  backgroundColor: colors.white,
  border: `1px solid ${colors.gray75}`,
  boxShadow: `0 2px 8px color-mix(in srgb, ${colors.gray900} 5%, transparent)`,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
    '&:active': {
      backgroundColor: colors.gray100,
    },
  },
})

export const cardDone = style({
  ...cardBase,
  backgroundColor: colors.gray50,
  border: 'none',
  boxShadow: 'none',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray100,
    },
    '&:active': {
      backgroundColor: colors.gray200,
    },
  },
})

export const item = style({
  position: 'relative',
  display: 'flex',
  flex: '0 0 267px',
  width: '267px',
  maxWidth: '100%',
  selectors: {
    '&:hover': {
      zIndex: 2,
    },
  },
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
  height: '100%',
  minWidth: 0,
})

export const copy = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  flex: '1 1 auto',
  alignSelf: 'stretch',
  minWidth: 0,
  height: '100%',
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
  display: 'block',
  minWidth: 0,
  maxWidth: '100%',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray900,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
})

export const titleDone = style({
  color: colors.gray500,
})

const tagBase = {
  display: 'block',
  boxSizing: 'border-box',
  width: 'fit-content',
  maxWidth: '100%',
  minWidth: 0,
  height: '23px',
  padding: '0 8px',
  borderRadius: '4px',
  color: colors.gray700,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '23px',
  letterSpacing: '-0.12px',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
} as const

export const tag = style({
  ...tagBase,
  backgroundColor: colors.gray50,
})

export const tagDone = style({
  ...tagBase,
  backgroundColor: colors.white,
})

export const tooltip = style({
  position: 'absolute',
  left: 0,
  top: '26px',
  zIndex: zIndex.tooltip,
  display: 'block',
  width: 'max-content',
  maxWidth: 'min(264px, calc(100vw - 48px))',
  padding: '8px 12px',
  borderRadius: '8px',
  backgroundColor: colors.primary50,
  boxShadow: `0 12px 32px color-mix(in srgb, ${colors.primary500} 10%, transparent)`,
  pointerEvents: 'none',
  selectors: {
    '&::before': {
      content: '""',
      position: 'absolute',
      left: '20px',
      top: '-4px',
      width: '8px',
      height: '8px',
      borderRadius: '1px',
      backgroundColor: colors.primary50,
      transform: 'rotate(45deg)',
    },
  },
})

export const tooltipText = style({
  display: 'block',
  width: 'max-content',
  maxWidth: '240px',
  color: colors.gray900,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  whiteSpace: 'normal',
  overflowWrap: 'anywhere',
})

export const error = style({
  margin: 0,
})
