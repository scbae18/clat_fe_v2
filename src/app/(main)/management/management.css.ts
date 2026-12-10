import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { cardGridResponsive } from '@/styles/tokens/grid'
import { media } from '@/styles/tokens/breakpoints'

const tabBase = {
  display: 'inline-flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  boxSizing: 'border-box',
  height: '38px',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  fontSize: '20px',
  letterSpacing: '-0.01em',
  lineHeight: '140%',
  padding: 0,
  whiteSpace: 'nowrap',
  flexShrink: 0,
  '@media': {
    [media.phone]: {
      minHeight: '44px',
      justifyContent: 'flex-end',
    },
  },
} as const

const tabUnderline = {
  content: '""',
  display: 'block',
  height: '2px',
  width: '100%',
} as const

export const pageTitleStyle = style({
  selectors: {
    '&&': {
      marginTop: '32px',
      marginBottom: 0,
      height: '39px',
      lineHeight: '39px',
    },
  },
  '@media': {
    [media.phone]: {
      selectors: {
        '&&': {
          marginTop: 0,
          height: 'auto',
          lineHeight: '140%',
        },
      },
    },
  },
})

export const tabContainerStyle = style({
  display: 'flex',
  alignItems: 'flex-end',
  boxSizing: 'border-box',
  height: '39px',
  flexWrap: 'wrap',
  gap: '12px 32px',
  marginTop: '28px',
  marginBottom: '29px',
  borderBottom: `1px solid ${colors.gray100}`,
  '@media': {
    [media.phone]: {
      height: 'auto',
      marginTop: '16px',
      marginBottom: '16px',
      gap: '12px',
    },
  },
})

export const tabGroupStyle = style({
  display: 'flex',
  alignItems: 'flex-end',
  gap: '28px',
  flexShrink: 0,
})

export const filterRowStyle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  marginBottom: '20px',
})

export const addClassButtonStyle = style({
  borderRadius: '6px',
  color: colors.white,
})

export const studentToolbarActionsStyle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  flexWrap: 'wrap',
  gap: '12px',
  flexShrink: 0,
  maxWidth: '100%',
  '@media': {
    [media.phone]: {
      width: '100%',
    },
  },
})

export const excelAddButtonStyle = style({
  selectors: {
    '&&': {
      width: '112px',
      height: '36px',
      padding: 0,
      borderRadius: '8px',
    },
  },
})

export const studentAddButtonStyle = style({
  selectors: {
    '&&': {
      height: '36px',
      padding: '8px 12px',
      borderRadius: '6px',
      gap: '4px',
      lineHeight: '1.4',
      letterSpacing: '-0.14px',
      color: colors.white,
    },
  },
})

export const tabMetaStyle = style({
  alignSelf: 'center',
})

export const tabStyle = style([tabBase, {
  color: colors.gray500,
  fontWeight: '500',
  selectors: {
    '&::after': {
      ...tabUnderline,
      backgroundColor: 'transparent',
    },
  },
}])

export const tabActiveStyle = style([tabBase, {
  color: colors.primary500,
  fontWeight: '700',
  selectors: {
    '&::after': {
      ...tabUnderline,
      backgroundColor: colors.primary500,
    },
  },
}])

export const gridStyle = style({
  ...cardGridResponsive,
  gridAutoRows: 'minmax(190px, auto)',
  '@media': {
    [media.tablet]: { gridTemplateColumns: 'repeat(2, 1fr)' },
    [media.phone]: {
      gridTemplateColumns: 'repeat(1, 1fr)',
      gridAutoRows: 'minmax(140px, auto)',
    },
  },
})

export const backButtonStyle = style({
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  color: colors.gray500,
  display: 'flex',
  alignItems: 'center',
  selectors: {
    '&:hover': {
      color: colors.gray700,
    },
  },
  '@media': {
    [media.phone]: {
      width: '44px',
      height: '44px',
      justifyContent: 'center',
      marginLeft: '-10px',
      flexShrink: 0,
    },
  },
})