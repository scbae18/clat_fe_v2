import { globalStyle, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'
export const titleStyle = style({
  margin: 0,
  letterSpacing: '-0.01em',
  lineHeight: '1.3',
})

export const formStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
})

globalStyle(`${formStyle} input`, {
  '@media': {
    [media.phone]: {
      fontSize: '16px',
      scrollMarginTop: '16px',
      scrollMarginBottom: '35vh',
    },
  },
})

export const nameRowStyle = style({
  display: 'flex',
  gap: '20px',
  alignItems: 'flex-start',
  width: '100%',
  '@media': {
    [media.phone]: {
      flexDirection: 'column',
    },
  },
})

export const fieldStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
})

export const nameFieldStyle = style({
  flex: '1 1 0',
  minWidth: 0,
  '@media': {
    [media.phone]: {
      width: '100%',
    },
  },
})

export const labelStyle = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  fontSize: fontStyles.bodyLg.fontSize,
  fontWeight: fontStyles.bodyLg.fontWeight,
  color: colors.gray900,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
})

export const requiredMarkStyle = style({
  color: colors.error500,
})

export const academyInputWrapStyle = style({
  position: 'relative',
  width: '100%',
})

export const academyGhostStyle = style({
  position: 'absolute',
  inset: 0,
  display: 'flex',
  alignItems: 'center',
  boxSizing: 'border-box',
  padding: '0 17px',
  overflow: 'hidden',
  whiteSpace: 'pre',
  pointerEvents: 'none',
  userSelect: 'none',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  '@media': {
    [media.phone]: {
      fontSize: '16px',
    },
  },
})

export const academyGhostTypedStyle = style({
  visibility: 'hidden',
  flexShrink: 0,
})

export const academyGhostHintStyle = style({
  flexShrink: 0,
  color: colors.gray300,
})

export const fieldInputStyle = style({
  height: '44px',
  boxSizing: 'border-box',
  padding: '12px 16px',
  borderColor: colors.gray100,
  color: colors.gray900,
  fontWeight: 500,
  selectors: {
    '&::placeholder': {
      color: colors.gray300,
    },
  },
})

export const dayGroupStyle = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '6px',
})

export const dayButtonRecipe = recipe({
  base: {
    width: '32px',
    padding: '6px 0',
    border: '1.5px solid transparent',
    borderRadius: '6px',
    cursor: 'pointer',
    fontFamily: 'Pretendard, sans-serif',
    fontSize: fontStyles.bodyMd.fontSize,
    fontWeight: 600,
    letterSpacing: '-0.01em',
    lineHeight: '140%',
    boxSizing: 'border-box',
    '@media': {
      [media.phone]: {
        width: '44px',
        minHeight: '44px',
        padding: 0,
      },
    },
    textAlign: 'center',
  },
  variants: {
    selected: {
      true: {
        backgroundColor: colors.primary100,
        borderColor: colors.primary500,
        color: colors.primary500,
      },
      false: {
        backgroundColor: colors.gray50,
        borderColor: 'transparent',
        color: colors.gray600,
        selectors: {
          '&:hover': {
            backgroundColor: colors.gray100,
          },
        },
      },
    },
  },
  defaultVariants: {
    selected: false,
  },
})

export const templateWrapStyle = style({
  position: 'relative',
})

export const templateTriggerStyle = style({
  height: '44px',
  boxSizing: 'border-box',
  padding: '12px 40px 12px 14px',
  borderColor: colors.gray100,
  fontSize: '14px',
  fontWeight: 500,
  letterSpacing: '-0.01em',
  gap: '8px',
  selectors: {
    '&&': {
      color: colors.gray900,
    },
    '&:hover': {
      backgroundColor: colors.gray50,
    },
    '&:active': {
      backgroundColor: colors.gray100,
    },
  },
})

globalStyle(`${templateTriggerStyle} svg`, {
  display: 'none',
})

export const templatePlaceholderStyle = style({
  selectors: {
    '&&': {
      color: colors.gray300,
    },
  },
})

export const templateChevronStyle = style({
  position: 'absolute',
  top: '14px',
  right: '14px',
  pointerEvents: 'none',
})

export const searchInputStyle = style({
  height: '46px',
  boxSizing: 'border-box',
  padding: '12px 14px',
  borderColor: colors.gray100,
  color: colors.gray900,
  fontSize: '12px',
  fontWeight: 500,
  letterSpacing: '-0.01em',
  selectors: {
    '&::placeholder': {
      color: colors.gray500,
      fontSize: '12px',
      fontWeight: 500,
    },
  },
  '@media': {
    [media.phone]: {
      fontSize: '16px',
      scrollMarginTop: '16px',
      scrollMarginBottom: '35vh',
      selectors: {
        '&::placeholder': {
          fontSize: '16px',
        },
      },
    },
  },
})

export const studentsStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  maxHeight: '196px',
  overflowY: 'auto',
})

export const studentButtonRecipe = recipe({
  base: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '8px',
    border: 'none',
    borderRadius: '6px',
    background: 'transparent',
    cursor: 'pointer',
    textAlign: 'left',
    font: 'inherit',
    ':focus-visible': {
      outline: `2px solid ${colors.primary500}`,
      outlineOffset: '2px',
    },
  },
  variants: {
    selected: {
      true: {
        backgroundColor: colors.primary50,
        selectors: {
          '&:hover': {
            backgroundColor: colors.primary50,
          },
          '&:active': {
            backgroundColor: colors.primary100,
          },
        },
      },
      false: {
        selectors: {
          '&:hover': {
            backgroundColor: colors.gray50,
          },
          '&:active': {
            backgroundColor: colors.gray100,
          },
        },
      },
    },
  },
})

export const checkOffStyle = style({
  flexShrink: 0,
  width: '16px',
  height: '16px',
  boxSizing: 'border-box',
  border: '1.5px solid #C8CAD6',
  borderRadius: '4px',
  backgroundColor: colors.white,
})

export const checkOnStyle = style({
  flexShrink: 0,
  display: 'block',
  width: '16px',
  height: '16px',
})

export const studentNameStyle = style({
  flexShrink: 0,
  fontWeight: 700,
})

export const studentMetaStyle = style({
  flex: '1 1 0',
  minWidth: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
})

export const studentSchoolStyle = style({
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

export const studentClassStyle = style({
  flexShrink: 0,
  maxWidth: '40%',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '1.4',
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const actionsStyle = style({
  display: 'flex',
  gap: '8px',
  width: '100%',
  marginTop: '20px',
  '@media': {
    [media.phone]: {
      flexDirection: 'column',
    },
  },
})

const actionButton = {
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
  '@media': {
    [media.phone]: {
      width: '100%',
      maxWidth: 'none',
      flex: '1 1 auto',
    },
  },
} as const

export const cancelButtonStyle = style({
  ...actionButton,
  backgroundColor: colors.gray50,
  color: colors.gray700,
  selectors: {
    '&:hover': { backgroundColor: colors.gray100 },
    '&:active': { backgroundColor: colors.gray200 },
  },
})

export const confirmButtonRecipe = recipe({
  base: actionButton,
  variants: {
    enabled: {
      true: {
        backgroundColor: colors.primary500,
        color: colors.white,
        selectors: {
          '&:hover': { backgroundColor: colors.primary600 },
          '&:active': { backgroundColor: colors.primary800 },
        },
      },
      false: {
        backgroundColor: colors.disabledBg,
        color: colors.gray300,
        cursor: 'not-allowed',
      },
    },
  },
  defaultVariants: {
    enabled: false,
  },
})
