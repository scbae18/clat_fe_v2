import { globalStyle, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'

export const classChipGroupStyle = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '6px',
  maxHeight: '160px',
  minWidth: 0,
  overflowX: 'hidden',
  overflowY: 'auto',
})

export const requiredMarkStyle = style({
  color: colors.error500,
})

export const addParentButtonStyle = style({
  alignSelf: 'flex-start',
  padding: 0,
  border: 'none',
  background: 'transparent',
  color: colors.gray500,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  letterSpacing: '-0.03em',
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      color: colors.primary500,
    },
  },
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      minHeight: '44px',
    },
  },
})

export const parentSendHintStyle = style({
  margin: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  color: colors.gray500,
  letterSpacing: '-0.02em',
  lineHeight: '140%',
})

export const phoneHintStyle = style({
  margin: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  color: colors.gray300,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
})

export const createTitleStyle = style({
  margin: 0,
})

export const createFormStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
})

globalStyle(`${createFormStyle} input`, {
  '@media': {
    [media.phone]: {
      fontSize: '16px',
      scrollMarginTop: '16px',
      scrollMarginBottom: '35vh',
    },
  },
})

export const createFieldStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
})

export const createLabelStyle = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  fontSize: fontStyles.bodyLg.fontSize,
  fontWeight: fontStyles.bodyLg.fontWeight,
  color: colors.gray900,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
})

export const createInputStyle = style({
  selectors: {
    '&::placeholder': {
      color: colors.gray500,
    },
  },
})

export const splitRowStyle = style({
  display: 'flex',
  gap: '12px',
  '@media': {
    [media.phone]: {
      flexDirection: 'column',
    },
  },
})

export const createActionsStyle = style({
  display: 'flex',
  gap: '8px',
  marginTop: '20px',
})

const createActionButton = {
  flex: 1,
  height: '46px',
  border: 'none',
  borderRadius: '8px',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: fontStyles.bodyLg.fontSize,
  fontWeight: '700',
  letterSpacing: '-0.01em',
  lineHeight: '140%',
} as const

export const createCancelButtonStyle = style({
  ...createActionButton,
  cursor: 'pointer',
  backgroundColor: colors.gray50,
  color: colors.gray700,
  selectors: {
    '&:hover': { backgroundColor: colors.gray100 },
    '&:active': { backgroundColor: colors.gray200 },
  },
})

export const createConfirmRecipe = recipe({
  base: createActionButton,
  variants: {
    enabled: {
      true: {
        cursor: 'pointer',
        backgroundColor: colors.primary500,
        color: colors.white,
        selectors: {
          '&:hover': { backgroundColor: colors.primary600 },
          '&:active': { backgroundColor: colors.primary800 },
        },
      },
      false: {
        cursor: 'not-allowed',
        backgroundColor: colors.primary50,
        color: colors.primary200,
      },
    },
  },
  defaultVariants: {
    enabled: false,
  },
})

export const createChipRecipe = recipe({
  base: {
    padding: '6px 12px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: fontStyles.titleSm.fontSize,
    fontWeight: fontStyles.titleSm.fontWeight,
    letterSpacing: '-0.01em',
    lineHeight: '140%',
    boxSizing: 'border-box',
    '@media': {
      [media.phone]: {
        minHeight: '44px',
      },
    },
    maxWidth: '100%',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  variants: {
    selected: {
      true: {
        backgroundColor: colors.primary100,
        border: `1.5px solid ${colors.primary500}`,
        color: colors.primary500,
      },
      false: {
        backgroundColor: colors.gray50,
        border: '1.5px solid transparent',
        color: colors.gray600,
      },
    },
  },
  defaultVariants: {
    selected: false,
  },
})
