import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'

export const rootStyle = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: '32px',
  width: '100%',
  minWidth: 0,
  boxSizing: 'border-box',
  padding: '1px',
})

export const introStyle = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '10px',
  width: '100%',
})

export const copyStyle = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: '12px',
  width: '100%',
})

export const timerIconWrapStyle = style({
  width: '56px',
  height: '56px',
  borderRadius: '28px',
  backgroundColor: colors.primary50,
  color: colors.primary500,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
})

export const titleStyle = style({
  margin: 0,
  fontSize: '20px',
  fontWeight: 600,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const subtitleStyle = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const unreachableBoxStyle = style({
  width: '100%',
  boxSizing: 'border-box',
  backgroundColor: colors.background,
  borderRadius: '8px',
  padding: '12px 14px',
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
})

export const unreachableTitleStyle = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 700,
  lineHeight: '20px',
  letterSpacing: '-0.01em',
  color: colors.error500,
})

export const unreachableNamesStyle = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  lineHeight: '20px',
  letterSpacing: '-0.01em',
  color: colors.error500,
})

export const methodRowStyle = style({
  display: 'flex',
  gap: '10px',
  width: '100%',
  '@media': {
    'screen and (max-width: 560px)': {
      flexDirection: 'column',
    },
  },
})

export const methodCardStyle = style({
  flex: '1 1 0',
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '10px',
  padding: '16px',
  borderRadius: '12px',
  border: `1px solid ${colors.gray100}`,
  backgroundColor: colors.white,
  cursor: 'pointer',
  textAlign: 'left',
  boxSizing: 'border-box',
})

export const methodCardSelectedStyle = style({
  backgroundColor: colors.primary50,
  border: `2px solid ${colors.primary500}`,
  padding: '15px',
})

export const methodTopStyle = style({
  display: 'flex',
  alignItems: 'center',
  width: '100%',
})

export const methodSpacerStyle = style({
  flex: '1 1 0',
  minWidth: 0,
  height: '1px',
})

export const methodTitleStyle = style({
  margin: 0,
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray700,
})

export const methodTitleSelectedStyle = style({
  color: colors.gray900,
})

export const methodDescStyle = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const methodIconStyle = style({
  width: '24px',
  height: '24px',
  flexShrink: 0,
})

export const radioIconStyle = style({
  width: '20px',
  height: '20px',
  flexShrink: 0,
})

export const fieldStyle = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: '10px',
  width: '100%',
  minWidth: 0,
  boxSizing: 'border-box',
})

export const sectionLabelStyle = style({
  margin: 0,
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const chipRowStyle = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '6px',
})

export const chipStyle = style({
  height: '32px',
  padding: '0 12px',
  border: '1.5px solid transparent',
  borderRadius: '6px',
  boxSizing: 'border-box',
  cursor: 'pointer',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 600,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  backgroundColor: colors.gray50,
  color: colors.gray600,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray100,
    },
    '&:active': {
      backgroundColor: colors.gray200,
    },
  },
})

export const chipSelectedStyle = style({
  backgroundColor: colors.primary100,
  borderColor: colors.primary500,
  color: colors.primary500,
  selectors: {
    '&:hover': {
      backgroundColor: colors.primary100,
    },
    '&:active': {
      backgroundColor: colors.primary200,
    },
  },
})

export const directInputStyle = style({
  display: 'block',
  width: '100%',
  maxWidth: '100%',
  minWidth: 0,
  height: '40px',
  padding: '0 12px',
  borderRadius: '8px',
  border: `1px solid ${colors.gray100}`,
  backgroundColor: colors.white,
  color: colors.gray900,
  fontSize: fontStyles.bodyMd.fontSize,
  letterSpacing: '-0.01em',
  boxSizing: 'border-box',
  appearance: 'textfield',
  selectors: {
    '&::-webkit-outer-spin-button': {
      appearance: 'none',
      margin: 0,
    },
    '&::-webkit-inner-spin-button': {
      appearance: 'none',
      margin: 0,
    },
    '&:focus': {
      outline: 'none',
      borderColor: colors.primary500,
    },
    '&::placeholder': {
      color: colors.gray300,
    },
  },
})

export const infoBoxStyle = style({
  width: '100%',
  boxSizing: 'border-box',
  backgroundColor: colors.primary50,
  borderRadius: '12px',
  padding: '16px 20px',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
})

export const infoLineStyle = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray700,
})

export const notifyRowStyle = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '8px',
  width: '100%',
  margin: 0,
  cursor: 'pointer',
})

export const notifyCheckboxStyle = style({
  flexShrink: 0,
  width: '16px',
  height: '16px',
  margin: '2px 0 0',
  accentColor: colors.primary500,
  cursor: 'pointer',
})

export const notifyLabelStyle = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray700,
})

export const actionsRowStyle = style({
  display: 'flex',
  gap: '8px',
  width: '100%',
})

export const actionButtonStyle = style({
  flex: '1 1 0',
  minWidth: 0,
  height: '46px',
  padding: '0 20px',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '16px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  whiteSpace: 'nowrap',
})

export const cancelBtnStyle = style({
  backgroundColor: colors.gray50,
  color: colors.gray700,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray100,
    },
    '&:active': {
      backgroundColor: colors.gray200,
    },
  },
})

export const primaryBtnStyle = style({
  backgroundColor: colors.primary500,
  color: colors.white,
  selectors: {
    '&:hover': {
      backgroundColor: colors.primary600,
    },
    '&:active': {
      backgroundColor: colors.primary800,
    },
  },
})

export const successCodeStyle = style({
  margin: '16px 0 24px',
  fontSize: '48px',
  fontWeight: 700,
  letterSpacing: '0.2em',
  color: colors.primary500,
  lineHeight: 1.2,
})

export const linkRowStyle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  padding: '12px 0',
  borderBottom: `1px solid ${colors.gray100}`,
  width: '100%',
})

export const linkNameStyle = style({
  fontSize: fontStyles.bodyLg.fontSize,
  fontWeight: 500,
  color: colors.gray900,
  flexShrink: 0,
})

export const copyBtnStyle = style({
  border: `1px solid ${colors.primary500}`,
  backgroundColor: colors.white,
  color: colors.primary500,
  borderRadius: '8px',
  padding: '8px 12px',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 600,
  cursor: 'pointer',
  flexShrink: 0,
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

export const linkListWrapStyle = style({
  width: '100%',
  maxHeight: '220px',
  overflowY: 'auto',
  marginBottom: '24px',
})

export const devNoteStyle = style({
  margin: '0 0 16px',
  fontSize: fontStyles.bodyMd.fontSize,
  color: colors.gray500,
  lineHeight: '140%',
})
