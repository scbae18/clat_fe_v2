import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'

export const tableWrapStyle = style({
  border: `1px solid ${colors.gray100}`,
  borderRadius: '8px',
  backgroundColor: colors.white,
  overflow: 'hidden',
})

export const tableStyle = style({
  width: '100%',
  borderCollapse: 'collapse',
  border: 'none',
})

export const thStyle = style({
  width: '160px',
  height: '48px',
  padding: '0 0 0 16px',
  boxSizing: 'border-box',
  verticalAlign: 'middle',
  backgroundColor: colors.gray50,
  color: colors.gray900,
  fontSize: fontStyles.titleSm.fontSize,
  fontWeight: fontStyles.titleSm.fontWeight,
  letterSpacing: '-0.03em',
  lineHeight: '20px',
  textAlign: 'left',
  borderBottom: `1px solid ${colors.gray100}`,
  borderRight: `1px solid ${colors.gray100}`,
  selectors: {
    'tr:last-child &': {
      borderBottom: 'none',
    },
  },
  '@media': {
    [media.phone]: {
      width: '96px',
    },
  },
})

export const labelRowStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
})

export const tdStyle = style({
  position: 'relative',
  height: '48px',
  boxSizing: 'border-box',
  verticalAlign: 'middle',
  overflow: 'visible',
  borderBottom: `1px solid ${colors.gray100}`,
  selectors: {
    'tr:last-child &': {
      borderBottom: 'none',
    },
  },
})

export const inputCellWrapStyle = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  minHeight: '48px',
  width: '100%',
})

export const inputStyle = style({
  display: 'block',
  width: '100%',
  minHeight: '48px',
  padding: '14px 16px',
  border: 'none',
  outline: 'none',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  color: colors.gray700,
  letterSpacing: '-0.03em',
  backgroundColor: 'transparent',
  resize: 'none',
  overflow: 'hidden',
  whiteSpace: 'pre-wrap',
  overflowWrap: 'break-word',
  lineHeight: '20px',
  boxSizing: 'border-box',
  '@media': {
    [media.phone]: {
      fontSize: '16px',
      scrollMarginTop: '16px',
      scrollMarginBottom: '35vh',
    },
  },
  selectors: {
    '&::placeholder': {
      color: colors.gray300,
    },
    '&:focus': {
      backgroundColor: colors.primary50,
    },
  },
})

export const addRowButtonStyle = style({
  marginTop: '8px',
  padding: '6px 8px',
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
  border: 'none',
  background: 'transparent',
  color: colors.gray300,
  fontSize: fontStyles.bodyMd.fontSize,
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      color: colors.primary500,
      backgroundColor: colors.gray50,
    },
  },
})

export const removeItemButtonStyle = style({
  width: '18px',
  height: '18px',
  padding: 0,
  border: 'none',
  borderRadius: '4px',
  background: 'transparent',
  color: colors.gray300,
  fontSize: '14px',
  lineHeight: 1,
  cursor: 'pointer',
  opacity: 0,
  transition: 'opacity 0.15s ease',
  '@media': {
    [media.phone]: {
      opacity: 1,
      width: '44px',
      height: '44px',
    },
  },
  selectors: {
    'tr:hover &': {
      opacity: 1,
    },
    '&:hover': {
      color: colors.gray500,
      backgroundColor: colors.gray50,
    },
  },
})

export const nameInputInlineStyle = style({
  width: '100%',
  padding: 0,
  border: 'none',
  outline: 'none',
  background: 'transparent',
  fontSize: fontStyles.titleSm.fontSize,
  fontWeight: fontStyles.titleSm.fontWeight,
  '@media': {
    [media.phone]: {
      fontSize: '16px',
    },
  },
  color: colors.gray900,
  letterSpacing: '-0.03em',
  selectors: {
    '&::placeholder': {
      color: colors.gray300,
    },
  },
})
