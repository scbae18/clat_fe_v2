import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { truncateRules } from '@/styles/tokens/textOverflow'
import { media } from '@/styles/tokens/breakpoints'
import { zIndex } from '@/styles/tokens/zIndex'

const itemTypography = {
  fontSize: fontStyles.titleSm.fontSize,
  fontWeight: fontStyles.titleSm.fontWeight,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
} as const

export const containerStyle = style({
  position: 'relative',
  display: 'inline-block',
})

export const containerFullWidthStyle = style({
  display: 'block',
  width: '100%',
})

export const triggerStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '32px',
  backgroundColor: colors.white,
  border: `1px solid ${colors.gray200}`,
  borderRadius: '8px',
  padding: '8px 16px',
  cursor: 'pointer',
  color: colors.gray700,
  transition: 'border-color 0.2s, color 0.2s',
  minWidth: 0,
  maxWidth: '100%',
  ...itemTypography,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
    '&:active': {
      backgroundColor: colors.gray100,
    },
  },
})

export const triggerLabelStyle = style([
  {
    flex: 1,
    minWidth: 0,
    textAlign: 'left',
  },
  truncateRules,
])

export const triggerNoBorderStyle = style({
  border: 'none',
  backgroundColor: colors.white,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
    '&:active': {
      backgroundColor: colors.gray100,
    },
  },
})

export const triggerFullWidthStyle = style({
  width: '100%',
  justifyContent: 'space-between',
})

export const triggerActiveStyle = style({
  color: colors.primary500,
})

export const triggerToggleStyle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  boxSizing: 'border-box',
  height: '36px',
  minWidth: '105px',
  padding: '0 16px',
  gap: '8px',
  border: `1px solid ${colors.gray50}`,
  borderRadius: '8px',
  backgroundColor: colors.white,
  color: colors.gray500,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.14px',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  '@media': {
    [media.phone]: {
      height: '44px',
    },
  },
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
    '&:active': {
      backgroundColor: colors.gray100,
    },
  },
})

export const triggerToggleSelectedStyle = style({
  color: colors.primary500,
})

export const menuStyle = style({
  position: 'fixed',
  backgroundColor: colors.white,
  border: `1px solid ${colors.gray200}`,
  borderRadius: '8px',
  zIndex: zIndex.modal + 20,
  minWidth: 0,
  overflowX: 'hidden',
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  padding: '8px 0',
})

export const menuNoBorderStyle = style({
  border: 'none',
  boxShadow: `0 4px 16px rgba(0, 0, 0, 0.08)`,
})

export const menuLabelStyle = style({
  padding: '8px 16px',
  color: colors.gray300,
  ...itemTypography,
})

export const optionStyle = style({
  display: 'flex',
  alignItems: 'center',
  padding: '8px 16px',
  cursor: 'pointer',
  color: colors.gray700,
  transition: 'background-color 0.15s',
  ...itemTypography,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
    '&:active': {
      backgroundColor: colors.gray100,
    },
  },
})

export const optionSelectedStyle = style({
  color: colors.primary500,
})

export const chevronStyle = style({
  transition: 'transform 0.2s ease',
  flexShrink: 0,
})

export const chevronOpenStyle = style({
  transform: 'rotate(180deg)',
})
