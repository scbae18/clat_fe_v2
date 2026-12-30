import { globalStyle, style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'

export const tableWrapStyle = style({
  overflowX: 'auto',
  border: `1px solid ${colors.gray100}`,
  borderRadius: '8px',
  backgroundColor: colors.white,
  WebkitOverflowScrolling: 'touch',
  overscrollBehaviorX: 'contain',
})

export const tableStyle = style({
  width: 'max-content',
  minWidth: '100%',
  borderCollapse: 'collapse',
  border: 'none',
})

export const trStyle = style({
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
})

export const trSelectedStyle = style({
  backgroundColor: colors.primary50,
  selectors: {
    '&:hover': {
      backgroundColor: colors.primary100,
    },
  },
})

export const trClickableStyle = style({
  cursor: 'pointer',
})

export const trLockedStyle = style({
  backgroundColor: colors.gray50,
  pointerEvents: 'none',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
})

globalStyle(`${trLockedStyle} td`, {
  color: colors.gray300,
})

globalStyle(`${trLockedStyle} td span`, {
  color: colors.gray300,
})

export const lockedProgressBarStyle = style({
  backgroundColor: colors.gray200,
})

export const thStyle = style({
  height: '40px',
  paddingLeft: '12px',
  paddingRight: '12px',
  backgroundColor: colors.gray50,
  color: colors.gray900,
  fontSize: fontStyles.titleSm.fontSize,
  fontWeight: fontStyles.titleSm.fontWeight,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  textAlign: 'left',
  borderBottom: `1px solid ${colors.gray100}`,
  borderRight: `1px solid ${colors.gray100}`,
  whiteSpace: 'nowrap',
  selectors: {
    '&:last-child': {
      borderRight: 'none',
    },
  },
})

const tdBase = {
  height: '40px',
  paddingLeft: '12px',
  paddingRight: '12px',
  color: colors.gray700,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  borderBottom: `1px solid ${colors.gray100}`,
  borderRight: `1px solid ${colors.gray100}`,
  whiteSpace: 'nowrap',
  selectors: {
    'tr:last-child &': {
      borderBottom: 'none',
    },
    '&:last-child': {
      borderRight: 'none',
    },
  },
} as const

export const tdStyle = style(tdBase)

export const stickyNameCellStyle = style({
  '@media': {
    [media.phone]: {
      position: 'sticky',
      left: 0,
      zIndex: 2,
      backgroundColor: colors.white,
      boxShadow: `4px 0 8px -6px ${colors.gray200}`,
      selectors: {
        'th&': {
          zIndex: 3,
          backgroundColor: colors.gray50,
        },
        [`${trStyle}:hover &`]: {
          backgroundColor: colors.gray50,
        },
        [`${trSelectedStyle} &`]: {
          backgroundColor: colors.primary50,
        },
        [`${trSelectedStyle}:hover &`]: {
          backgroundColor: colors.primary100,
        },
        [`${trLockedStyle} &`]: {
          backgroundColor: colors.gray50,
        },
        [`${trLockedStyle}:hover &`]: {
          backgroundColor: colors.gray50,
        },
      },
    },
  },
})

export const tdPhoneStyle = style([
  tdBase,
  {
    fontVariantNumeric: 'tabular-nums',
  },
])

export const tdParentPhonesStyle = style([
  tdBase,
  {
    height: 'auto',
    minHeight: '40px',
    paddingTop: '8px',
    paddingBottom: '8px',
    whiteSpace: 'pre',
    fontVariantNumeric: 'tabular-nums',
  },
])

export const tdCompletionStyle = style({
  padding: 0,
  borderBottom: `1px solid ${colors.gray100}`,
  selectors: {
    'tr:last-child &': {
      borderBottom: 'none',
    },
  },
})

export const completionCellStyle = style({
  height: '100%',
  paddingLeft: '12px',
  paddingRight: '12px',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
})

export const progressTrackStyle = style({
  width: '120px',
  height: '12px',
  backgroundColor: colors.gray50,
  borderRadius: '999px',
  overflow: 'hidden',
  flexShrink: 0,
})

export const progressBarStyle = style({
  height: '100%',
  borderRadius: '999px',
  transition: 'width 0.3s',
})

export const noRecordTextStyle = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  color: colors.gray500,
  letterSpacing: '-0.14px',
  lineHeight: '140%',
  flexShrink: 0,
  whiteSpace: 'nowrap',
})

export const percentTextStyle = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  color: colors.gray700,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  flexShrink: 0,
  whiteSpace: 'nowrap',
})

export const remainingTextStyle = style({
  fontSize: fontStyles.titleSm.fontSize,
  fontWeight: fontStyles.titleSm.fontWeight,
  letterSpacing: '-0.03em',
  flexShrink: 0,
  whiteSpace: 'nowrap',
})

export const gradeHeaderStyle = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
})

export const gradeBumpWrapStyle = style({
  position: 'relative',
  display: 'inline-flex',
})

export const gradeBumpTooltipStyle = style({
  position: 'absolute',
  left: '50%',
  top: 'calc(100% + 8px)',
  transform: 'translateX(-50%)',
  padding: '6px 8px',
  borderRadius: '6px',
  backgroundColor: colors.gray900,
  color: colors.white,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  whiteSpace: 'nowrap',
  pointerEvents: 'none',
  opacity: 0,
  visibility: 'hidden',
  zIndex: 2,
  selectors: {
    [`${gradeBumpWrapStyle}:hover &`]: {
      opacity: 1,
      visibility: 'visible',
    },
  },
})

export const gradeBumpButtonStyle = style({
  border: 'none',
  background: 'none',
  padding: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 700,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  color: colors.primary500,
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  selectors: {
    '&:hover:not(:disabled)': {
      color: colors.primary600,
    },
    '&:disabled': {
      color: colors.gray300,
      cursor: 'not-allowed',
    },
  },
})

export const nameWithCheckStyle = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '12px',
  maxWidth: '100%',
  minWidth: 0,
})

export const nameTextStyle = style({
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
})

export const rowCheckOffStyle = style({
  width: '14px',
  height: '14px',
  flexShrink: 0,
  boxSizing: 'border-box',
  borderRadius: '2px',
  border: `1.5px solid ${colors.gray200}`,
  backgroundColor: colors.white,
})

export const rowCheckOnStyle = style({
  flexShrink: 0,
  color: colors.primary500,
})

export const deleteButtonStyle = style({
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: 0,
  display: 'flex',
  alignItems: 'center',
  color: colors.gray300,
  marginLeft: 'auto',
  pointerEvents: 'auto',
  flexShrink: 0,
  borderRadius: '8px',
  '@media': {
    [media.phone]: {
      width: '44px',
      height: '44px',
      justifyContent: 'center',
    },
  },
  selectors: {
    '&:hover': {
      color: colors.gray500,
      backgroundColor: colors.gray50,
    },
    '&:active': {
      color: colors.gray500,
      backgroundColor: colors.gray100,
    },
  },
})
