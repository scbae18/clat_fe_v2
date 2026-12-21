import { recipe } from '@vanilla-extract/recipes'
import { colors, hoverDim } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'

export const buttonRecipe = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '4px',
    border: 'none',
    borderRadius: '8px',
    boxSizing: 'border-box',
    cursor: 'pointer',
    fontFamily: 'Pretendard, sans-serif',
    transition: 'background-color 0.2s, opacity 0.2s',
    whiteSpace: 'nowrap',
    selectors: {
      '&:disabled': {
        cursor: 'not-allowed',
        opacity: 1,
        boxShadow: 'none',
      },
    },
  },
  variants: {
    variant: {
      primary: {
        backgroundColor: colors.primary500,
        color: colors.gray50,
        selectors: {
          '&:hover:not(:disabled)': { backgroundColor: colors.primary600 },
          '&:active:not(:disabled)': { backgroundColor: colors.primary800 },
          '&:disabled': { backgroundColor: colors.disabledBg, color: colors.gray300 },
        },
      },
      secondary: {
        backgroundColor: colors.primary100,
        color: colors.primary500,
        selectors: {
          '&:hover:not(:disabled)': { backgroundColor: colors.primary200 },
          '&:active:not(:disabled)': { backgroundColor: colors.primary300 },
          '&:disabled': { backgroundColor: colors.disabledBg, color: colors.gray300 },
        },
      },
      ghost: {
        backgroundColor: colors.gray50,
        color: colors.gray500,
        selectors: {
          '&:hover:not(:disabled)': { backgroundColor: colors.gray100 },
          '&:active:not(:disabled)': { backgroundColor: colors.gray200 },
          '&:disabled': { backgroundColor: colors.disabledBg, color: colors.gray300 },
        },
      },
      outlined: {
        backgroundColor: colors.white,
        color: colors.gray700,
        outline: `1px solid ${colors.gray100}`,
        selectors: {
          '&:hover:not(:disabled)': {
            backgroundColor: colors.gray50,
          },
          '&:active:not(:disabled)': {
            backgroundColor: colors.gray100,
          },
          '&:disabled': {
            backgroundColor: colors.disabledBg,
            color: colors.gray300,
            outline: 'none',
          },
        },
      },
      danger: {
        backgroundColor: colors.error500,
        color: colors.white,
        selectors: {
          '&:hover:not(:disabled)': { backgroundImage: hoverDim[8] },
          '&:active:not(:disabled)': { backgroundImage: hoverDim[16] },
          '&:disabled': {
            backgroundColor: colors.disabledBg,
            color: colors.gray300,
            backgroundImage: 'none',
          },
        },
      },
      endClass: {
        backgroundColor: colors.white,
        color: colors.primary500,
        outline: `1px solid ${colors.primary200}`,
        selectors: {
          '&:hover:not(:disabled)': {
            backgroundColor: colors.primary500,
            color: colors.white,
            outline: `1px solid ${colors.primary500}`,
          },
          '&:active:not(:disabled)': {
            backgroundColor: colors.primary600,
          },
        },
      },
      deleteClass: {
        backgroundColor: colors.white,
        color: colors.error500,
        outline: `1px solid ${colors.error200}`,
        selectors: {
          '&:hover:not(:disabled)': {
            backgroundColor: colors.error500,
            color: colors.white,
            outline: `1px solid ${colors.error500}`,
          },
          '&:active:not(:disabled)': {
            backgroundColor: colors.error600,
          },
        },
      },
    },
    size: {
      sm: {
        padding: '8px 12px',
        fontSize: '14px',
        fontWeight: '600',
        borderRadius: '8px',
        '@media': {
          [media.phone]: { minHeight: '44px' },
        },
      },
      md: {
        padding: '12px 24px',
        fontSize: '14px',
        fontWeight: '600',
        borderRadius: '8px',
        '@media': {
          [media.phone]: { minHeight: '44px' },
        },
      },
      lg: {
        padding: '16px 24px',
        fontSize: '16px',
        fontWeight: '600',
        borderRadius: '12px',
        '@media': {
          [media.phone]: { minHeight: '44px' },
        },
      },
      form: {
        height: '46px',
        padding: '0 20px',
        fontSize: '16px',
        fontWeight: '700',
        letterSpacing: '-0.01em',
        borderRadius: '8px',
      },
    },
    shape: {
      square: {},
      capsule: {
        height: '48px',
        borderRadius: '999px',
        padding: '0 32px',
      },
    },
    fullWidth: {
      true: { width: '100%' },
    },
  },
  compoundVariants: [
    {
      variants: { variant: 'ghost', size: 'form' },
      style: { color: colors.gray700 },
    },
  ],
  defaultVariants: {
    variant: 'primary',
    size: 'md',
    shape: 'square',
  },
})
