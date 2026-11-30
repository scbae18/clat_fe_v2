import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
export const titleStyle = style({
  margin: 0,
})

export const formStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
})

export const fieldStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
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

export const fieldInputStyle = style({
  selectors: {
    '&::placeholder': {
      color: colors.gray500,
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

export const templateTriggerStyle = style({
  height: '48px',
  boxSizing: 'border-box',
  borderColor: colors.gray100,
  fontWeight: '500',
  selectors: {
    '&&': {
      color: colors.gray900,
    },
  },
})

export const actionsStyle = style({
  display: 'flex',
  gap: '8px',
  width: '100%',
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
} as const

export const cancelButtonStyle = style({
  ...actionButton,
  backgroundColor: colors.gray50,
  color: colors.gray700,
  selectors: {
    '&:hover': { backgroundColor: colors.gray75 },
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
        },
      },
      false: {
        backgroundColor: colors.primary50,
        color: colors.primary200,
        cursor: 'not-allowed',
      },
    },
  },
  defaultVariants: {
    enabled: false,
  },
})
