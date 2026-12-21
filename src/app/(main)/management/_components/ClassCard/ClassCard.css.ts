import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { interactiveCardStyleRule } from '@/styles/tokens/card'
import { truncateRules } from '@/styles/tokens/textOverflow'

const hoverEase = '150ms ease-out'
const hoverShadow = '0px 8px 18px 0px rgba(51, 56, 77, 0.1)'

export const cardRecipe = recipe({
  base: {
    ...interactiveCardStyleRule,
    display: 'flex',
    flexDirection: 'column',
    transform: 'translateY(0)',
    boxShadow: '0px 0px 0px 0px rgba(51, 56, 77, 0)',
    transition: `background-color ${hoverEase}, transform ${hoverEase}, box-shadow ${hoverEase}`,
    selectors: {
      '&:hover': {
        backgroundColor: colors.gray50,
        transform: 'translateY(-2px)',
        boxShadow: hoverShadow,
        zIndex: 1,
      },
    },
    '@media': {
      '(prefers-reduced-motion: reduce)': {
        transition: 'background-color 0.2s',
        selectors: {
          '&:hover': {
            transform: 'none',
            boxShadow: 'none',
          },
        },
      },
    },
  },
  variants: {
    ended: {
      true: {
        backgroundColor: colors.gray50,
        borderColor: colors.gray50,
        selectors: {
          '&:hover': { backgroundColor: colors.gray100 },
        },
      },
      false: {},
    },
  },
  defaultVariants: {
    ended: false,
  },
})

export const fadedStyle = style({
  opacity: 0.24,
})

export const endedAcademyChipStyle = style({
  backgroundColor: colors.background,
  fontWeight: '700',
})

export const endedBadgeStyle = style({
  fontWeight: '700',
})

export const headerStyle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: '16px',
})

export const chipGroupStyle = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '4px',
  minWidth: 0,
})

export const cardTitleStyle = style([
  {
    fontSize: fontStyles.headingLg.fontSize,
    fontWeight: fontStyles.headingLg.fontWeight,
    letterSpacing: '-0.03em',
    lineHeight: '140%',
    color: colors.gray900,
    minWidth: 0,
  },
  truncateRules,
])

export const dateStyle = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  color: colors.gray300,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
})

export const infoGroupStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  marginTop: '12px',
})

export const infoRowStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  color: colors.gray500,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
})