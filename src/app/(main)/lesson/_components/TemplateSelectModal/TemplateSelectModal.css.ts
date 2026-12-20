import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'

export const modalContentStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
})

export const chipGroupStyle = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
})

export const actionsStyle = style({
  display: 'flex',
  gap: '8px',
  width: '100%',
  marginTop: '24px',
})

export const splitButtonStyle = style({
  flex: '1 1 0',
  minWidth: 0,
})

export const chipButtonRecipe = recipe({
  base: {
    height: '40px',
    '@media': {
      [media.phone]: {
        height: '44px',
        minHeight: '44px',
      },
    },
    padding: '0 16px',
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
        backgroundColor: colors.primary100,
        border: `1px solid ${colors.primary500}`,
        color: colors.primary500,
      },
      false: {
        backgroundColor: colors.white,
        border: `1px solid ${colors.gray100}`,
        color: colors.gray500,
        selectors: {
          '&:hover': {
            backgroundColor: colors.gray50,
          },
        },
      },
    },
    current: {
      true: {
        backgroundColor: colors.gray100,
        border: `1px solid ${colors.gray200}`,
        color: colors.gray500,
        cursor: 'not-allowed',
      },
      false: {},
    },
  },
  compoundVariants: [
    {
      variants: { current: true },
      style: {
        selectors: {
          '&:hover': {
            backgroundColor: colors.gray100,
          },
        },
      },
    },
  ],
  defaultVariants: {
    selected: false,
    current: false,
  },
})

export const templateCompareStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  '@media': {
    [media.phone]: {
      flexDirection: 'column',
      alignItems: 'stretch',
    },
  },
})

export const changeConfirmStyle = style({
  selectors: {
    '&&:not(:disabled)': {
      color: colors.white,
    },
  },
})

export const compareArrowStyle = style({
  color: colors.gray500,
  flexShrink: 0,
})

export const templateColStyle = style({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  padding: '16px',
  backgroundColor: colors.background,
  borderRadius: '12px',
  minWidth: 0,
})

export const templateColTitleStyle = style({
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: '700',
  letterSpacing: '-0.01em',
  lineHeight: '140%',
  color: colors.gray500,
})

export const itemChipGroupStyle = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '6px',
})

export const currentTemplateNameStyle = style({
  height: '40px',
  padding: '0 14px',
  borderRadius: '8px',
  backgroundColor: colors.white,
  color: colors.gray700,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  display: 'flex',
  alignItems: 'center',
  letterSpacing: '-0.01em',
})

export const compareDropdownStyle = style({
  selectors: {
    '&&': {
      height: '40px',
      padding: '0 14px',
      fontWeight: '700',
      boxSizing: 'border-box',
    },
  },
})

export const compareChipStyle = style({
  selectors: {
    '&&': {
      height: '23px',
      padding: '3px 8px',
      boxSizing: 'border-box',
    },
  },
})

export const droppedChipStyle = style({
  textDecorationLine: 'line-through',
})

export const droppedNoticeStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
})

export const droppedTitleStyle = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: '700',
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.error500,
})

export const droppedDetailStyle = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.error500,
})