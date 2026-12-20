import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { truncateRules } from '@/styles/tokens/textOverflow'
import { media } from '@/styles/tokens/breakpoints'

export const infoGridStyle = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  alignItems: 'start',
  gap: '20px',
  '@media': {
    [media.phone]: {
      gridTemplateColumns: '1fr',
    },
  },
})

export const tableWrapStyle = style({
  overflow: 'hidden',
  border: `1px solid ${colors.gray100}`,
  borderRadius: '8px',
  backgroundColor: colors.white,
})

export const tableStyle = style({
  width: '100%',
  borderCollapse: 'collapse',
  border: 'none',
})

export const thStyle = style({
  width: '116px',
  height: '40px',
  padding: '0 16px',
  backgroundColor: colors.gray50,
  color: colors.gray900,
  fontSize: fontStyles.titleSm.fontSize,
  fontWeight: fontStyles.titleSm.fontWeight,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  textAlign: 'left',
  borderRight: `1px solid ${colors.gray100}`,
  borderBottom: `1px solid ${colors.gray100}`,
  selectors: {
    'tr:last-child &': {
      borderBottom: 'none',
    },
  },
})

export const tdStyle = style([
  {
    height: '40px',
    '@media': {
      [media.phone]: {
        height: 'auto',
        minHeight: '44px',
      },
    },
    padding: '0 16px',
    backgroundColor: colors.white,
    color: colors.gray700,
    fontSize: fontStyles.bodyMd.fontSize,
    fontWeight: fontStyles.bodyMd.fontWeight,
    letterSpacing: '-0.03em',
    lineHeight: '140%',
    borderRight: `1px solid ${colors.gray100}`,
    borderBottom: `1px solid ${colors.gray100}`,
    maxWidth: 0,
    selectors: {
      'tr:last-child &': {
        borderBottom: 'none',
      },
      '&:last-child': {
        borderRight: 'none',
      },
    },
  },
  truncateRules,
])

export const tdValueStyle = style({
  height: '40px',
  padding: '0 16px',
  backgroundColor: colors.white,
  color: colors.gray700,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  borderRight: `1px solid ${colors.gray100}`,
  borderBottom: `1px solid ${colors.gray100}`,
  selectors: {
    'tr:last-child &': {
      borderBottom: 'none',
    },
    '&:last-child': {
      borderRight: 'none',
    },
  },
})

export const tableWrapMenuStyle = style([
  tableWrapStyle,
  {
    position: 'relative',
    zIndex: 5,
    overflow: 'visible',
  },
])

export const tdEditStyle = style({
  height: '40px',
  padding: '0 12px',
  overflow: 'hidden',
  '@media': {
    [media.phone]: {
      height: 'auto',
      minHeight: '52px',
      paddingTop: '6px',
      paddingBottom: '6px',
      overflow: 'visible',
    },
  },
  verticalAlign: 'middle',
  backgroundColor: colors.white,
  borderRight: `1px solid ${colors.gray100}`,
  borderBottom: `1px solid ${colors.gray100}`,
  selectors: {
    'tr:last-child &': {
      borderBottom: 'none',
    },
    '&:last-child': {
      borderRight: 'none',
    },
  },
})

export const valueLineStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  minWidth: 0,
})

export const valueTextStyle = style({
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

export const pencilButtonStyle = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '24px',
  height: '24px',
  padding: 0,
  border: 'none',
  background: 'none',
  color: colors.gray500,
  cursor: 'pointer',
  flexShrink: 0,
  borderRadius: '8px',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
  '@media': {
    [media.phone]: {
      width: '44px',
      height: '44px',
    },
  },
})

export const tdEditMenuStyle = style([
  tdEditStyle,
  {
    overflow: 'visible',
  },
])

export const cellInputStyle = style({
  width: '100%',
  height: '28px',
  padding: '0 8px',
  border: `1px solid ${colors.primary500}`,
  borderRadius: '6px',
  backgroundColor: colors.white,
  color: colors.gray700,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  outline: 'none',
  boxSizing: 'border-box',
  selectors: {
    '&::placeholder': {
      color: colors.gray300,
    },
  },
  '@media': {
    [media.phone]: {
      height: '44px',
      fontSize: '16px',
      scrollMarginTop: '16px',
      scrollMarginBottom: '35vh',
    },
  },
})

export const templateTriggerStyle = style({
  selectors: {
    '&&': {
      height: '28px',
      boxSizing: 'border-box',
      padding: '0 8px',
      gap: '8px',
      borderColor: colors.primary500,
      borderRadius: '6px',
    },
  },
  '@media': {
    [media.phone]: {
      selectors: {
        '&&': {
          height: '44px',
          fontSize: '16px',
        },
      },
    },
  },
})

export const templatePlaceholderStyle = style({
  selectors: {
    '&&': {
      color: colors.gray300,
    },
  },
})

export const dayGroupStyle = style({
  display: 'flex',
  flexWrap: 'nowrap',
  alignItems: 'center',
  gap: '4px',
  '@media': {
    [media.phone]: {
      flexWrap: 'wrap',
      gap: '8px',
    },
  },
})

export const dayButtonRecipe = recipe({
  base: {
    boxSizing: 'border-box',
    width: '28px',
    height: '24px',
    borderRadius: '8px',
    '@media': {
      [media.phone]: {
        width: '44px',
        height: '44px',
      },
    },
    cursor: 'pointer',
    fontSize: fontStyles.bodyMd.fontSize,
    fontWeight: fontStyles.bodyMd.fontWeight,
    letterSpacing: '-0.03em',
    lineHeight: '140%',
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
        color: colors.gray700,
        selectors: {
          '&:hover': {
            backgroundColor: colors.gray50,
          },
        },
      },
    },
  },
  defaultVariants: {
    selected: false,
  },
})