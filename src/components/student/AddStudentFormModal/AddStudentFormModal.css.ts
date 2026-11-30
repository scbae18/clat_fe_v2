import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'

export const fieldGroupStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '36px',
  marginBottom: '40px',
})

export const fieldStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
})

export const labelStyle = style({
  fontSize: fontStyles.headingSm.fontSize,
  fontWeight: fontStyles.headingSm.fontWeight,
  color: colors.gray900,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
})

export const classChipGroupStyle = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
  maxHeight: '160px',
  overflowY: 'auto',
})

export const headerStyle = style({
  marginBottom: '24px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexShrink: 0,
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
})

export const parentSendHintStyle = style({
  margin: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  color: colors.gray500,
  letterSpacing: '-0.02em',
  lineHeight: '140%',
})

export const actionsStyle = style({
  display: 'flex',
  gap: '8px',
  flexShrink: 0,
  paddingTop: '8px',
})

export const createTitleStyle = style({
  margin: 0,
})

export const createFormStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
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
    '&:hover': { backgroundColor: colors.gray75 },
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
    padding: '6px 14px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: fontStyles.bodyMd.fontSize,
    letterSpacing: '-0.01em',
    lineHeight: '140%',
    boxSizing: 'border-box',
  },
  variants: {
    selected: {
      true: {
        backgroundColor: colors.primary50,
        border: `1px solid ${colors.primary300}`,
        color: colors.primary500,
        fontWeight: '700',
      },
      false: {
        backgroundColor: colors.gray50,
        border: '1px solid transparent',
        color: colors.gray700,
        fontWeight: fontStyles.bodyMd.fontWeight,
      },
    },
  },
  defaultVariants: {
    selected: false,
  },
})

export const classChipRecipe = recipe({
  base: {
    padding: '8px 16px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: fontStyles.bodyMd.fontSize,
    fontWeight: fontStyles.bodyMd.fontWeight,
    letterSpacing: '-0.03em',
    lineHeight: '140%',
    transition: 'background-color 0.15s, border-color 0.15s, color 0.15s',
  },
  variants: {
    selected: {
      true: {
        backgroundColor: colors.primary50,
        border: `1px solid ${colors.primary500}`,
        color: colors.primary500,
        selector: {
          '&hover': {
            backgroundColor: colors.primary100,
          },
        },
      },
      false: {
        backgroundColor: colors.white,
        border: `1px solid ${colors.gray100}`,
        color: colors.gray700,
        selectors: {
          '&:hover': {
            backgroundColor: colors.gray50,
            borderColor: colors.gray200,
          },
        },
      },
    },
  },
  defaultVariants: {
    selected: false,
  },
})
