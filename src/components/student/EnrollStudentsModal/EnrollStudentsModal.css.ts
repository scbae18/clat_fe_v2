import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { listItemRowStyle, listItemRowSelectedStyle } from '@/components/common/styles/listItem.css'

export const titleStyle = style({
  marginBottom: '20px',
})

export const searchWrapperStyle = style({
  marginBottom: '16px',
})

export const studentListStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  marginBottom: '40px',
  maxHeight: '320px',
  overflowY: 'auto',
})

export const studentRowStyle = listItemRowStyle

export const studentRowSelectedStyle = listItemRowSelectedStyle

export const studentNameStyle = style({
  fontSize: fontStyles.titleSm.fontSize,
  fontWeight: fontStyles.titleSm.fontWeight,
  color: colors.gray900,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
})

export const studentPhoneStyle = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  color: colors.gray500,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
})

export const actionsStyle = style({
  display: 'flex',
  gap: '8px',
  marginTop: '24px',
})

export const classTitleGroupStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  marginBottom: '24px',
})

export const classSubtitleStyle = style({
  margin: 0,
})

export const classListStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  marginBottom: '24px',
  maxHeight: '240px',
  overflowY: 'auto',
})

export const classRowStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  minHeight: '38px',
  padding: '0 8px',
  borderRadius: '8px',
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
})

export const classRowSelectedStyle = style({
  backgroundColor: colors.primary50,
  selectors: {
    '&:hover': {
      backgroundColor: colors.primary50,
    },
  },
})

export const classCheckStyle = style({
  width: '16px',
  height: '16px',
  flexShrink: 0,
  boxSizing: 'border-box',
  borderRadius: '2px',
  border: `1.5px solid ${colors.gray200}`,
  backgroundColor: colors.white,
})

export const classCheckOnStyle = style({
  width: '16px',
  height: '16px',
  flexShrink: 0,
  color: colors.primary500,
})

export const classNameStyle = style({
  flexShrink: 0,
  fontSize: fontStyles.titleSm.fontSize,
  fontWeight: fontStyles.titleSm.fontWeight,
  color: colors.gray900,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
})

export const classSchoolStyle = style({
  flexShrink: 1,
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  color: colors.gray500,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
})

export const classSpacerStyle = style({
  flex: '1 1 auto',
  minWidth: '8px',
})

export const classAffiliationStyle = style({
  flexShrink: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  color: colors.gray500,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
})

export const classActionsStyle = style({
  display: 'flex',
  gap: '8px',
  width: '100%',
})

const classActionButton = {
  flex: '1 1 240px',
  width: '240px',
  maxWidth: '240px',
  height: '46px',
  boxSizing: 'border-box',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: fontStyles.bodyLg.fontSize,
  fontWeight: '700',
  letterSpacing: '-0.01em',
  lineHeight: '140%',
} as const

export const classCancelButtonStyle = style({
  ...classActionButton,
  backgroundColor: colors.gray50,
  color: colors.gray700,
  selectors: {
    '&:hover': { backgroundColor: colors.gray75 },
  },
})

export const classConfirmButtonStyle = style({
  ...classActionButton,
  backgroundColor: colors.primary500,
  color: colors.white,
  selectors: {
    '&:hover:not(:disabled)': { backgroundColor: colors.primary600 },
    '&:disabled': {
      backgroundColor: colors.primary50,
      color: colors.primary200,
      cursor: 'not-allowed',
    },
  },
})

export const emptyStyle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '48px 0',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  color: colors.gray300,
  letterSpacing: '-0.03em',
})
