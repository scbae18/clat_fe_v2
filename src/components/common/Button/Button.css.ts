import { recipe } from '@vanilla-extract/recipes'
import { buttonStateOverlay, colors } from '@/styles/tokens/colors'

const disabledStyle = {
  backgroundColor: colors.gray75,
  backgroundImage: 'none',
  color: colors.gray300,
  outline: 'none',
  boxShadow: 'none',
} as const

const focusRing = {
  outline: `2px solid ${colors.primary300}`,
  outlineOffset: '3px',
} as const

const darkButton = (backgroundColor: string) => ({
  backgroundColor,
  backgroundImage: 'none',
  color: colors.white,
  selectors: {
    '&:hover:not(:disabled)': { backgroundImage: buttonStateOverlay.white12 },
    '&:active:not(:disabled)': { backgroundImage: buttonStateOverlay.black18 },
    '&:focus-visible:not(:disabled)': {
      backgroundImage: buttonStateOverlay.white12,
      ...focusRing,
    },
    '&:disabled': disabledStyle,
  },
})

const lightButton = (
  backgroundColor: string,
  color: string,
  hoverOverlay: string,
  pressedOverlay: string,
) => ({
  backgroundColor,
  backgroundImage: 'none',
  color,
  selectors: {
    '&:hover:not(:disabled)': { backgroundImage: hoverOverlay },
    '&:active:not(:disabled)': { backgroundImage: pressedOverlay },
    '&:focus-visible:not(:disabled)': {
      backgroundImage: hoverOverlay,
      ...focusRing,
    },
    '&:disabled': disabledStyle,
  },
})

const sizeL = {
  height: '46px',
  padding: '12px 20px',
  fontSize: '16px',
  fontWeight: '700',
  letterSpacing: '-0.01em',
  borderRadius: '8px',
} as const

const sizeM = {
  height: '36px',
  padding: '8px 12px',
  fontSize: '14px',
  fontWeight: '600',
  letterSpacing: '-0.01em',
  borderRadius: '6px',
} as const

const sizeS = {
  height: '29px',
  padding: '6px 12px',
  fontSize: '12px',
  fontWeight: '700',
  letterSpacing: '-0.01em',
  borderRadius: '6px',
} as const

const primaryStyle = darkButton(colors.primary500)
const dangerStyle = darkButton(colors.error500)
const softStyle = lightButton(
  colors.primary100,
  colors.primary500,
  buttonStateOverlay.primary12,
  buttonStateOverlay.primary24,
)
const grayStyle = lightButton(colors.gray50, colors.gray700, buttonStateOverlay.gray12, buttonStateOverlay.gray24)
const textStyle = {
  ...lightButton('transparent', colors.primary500, buttonStateOverlay.primary12, buttonStateOverlay.primary24),
  padding: '6px 4px',
}

export const buttonRecipe = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '4px',
    border: 'none',
    boxSizing: 'border-box',
    cursor: 'pointer',
    fontFamily: 'Pretendard, sans-serif',
    lineHeight: 1.4,
    whiteSpace: 'nowrap',
    outline: 'none',
    transition: 'background-color 0.2s, background-image 0.2s',
    selectors: {
      '&:disabled': {
        cursor: 'not-allowed',
        opacity: 1,
      },
    },
  },
  variants: {
    variant: {
      primary: primaryStyle,
      secondary: softStyle,
      soft: softStyle,
      ghost: grayStyle,
      gray: grayStyle,
      outlined: grayStyle,
      text: textStyle,
      danger: dangerStyle,
      endClass: softStyle,
      deleteClass: dangerStyle,
    },
    size: {
      l: sizeL,
      m: sizeM,
      s: sizeS,
      form: sizeL,
      lg: sizeL,
      md: sizeM,
      sm: sizeM,
    },
    shape: {
      square: {},
      capsule: {},
    },
    fullWidth: {
      true: { width: '100%' },
    },
  },
  compoundVariants: [
    {
      variants: { variant: 'text' },
      style: {
        height: '29px',
        padding: '6px 4px',
        fontSize: '12px',
        fontWeight: '700',
        letterSpacing: '-0.01em',
        borderRadius: '6px',
      },
    },
  ],
  defaultVariants: {
    variant: 'primary',
    size: 'md',
    shape: 'square',
  },
})
