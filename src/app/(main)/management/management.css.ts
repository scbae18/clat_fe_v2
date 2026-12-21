import { globalStyle, style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { cardGridResponsive } from '@/styles/tokens/grid'
import { media } from '@/styles/tokens/breakpoints'
import { mobileTopBarHeightVar } from '@/styles/layoutVars.css'

/** Matches `main` padding in MainShell.css.ts so the header sticks where it already sits. */
const shellPaddingTop = '48px'
const shellPaddingTopPhone = `calc(${mobileTopBarHeightVar} + 16px)`

export const pageHeaderStyle = style({
  position: 'sticky',
  top: shellPaddingTop,
  zIndex: 20,
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: colors.background,
  '::before': {
    content: '""',
    position: 'absolute',
    left: 0,
    right: 0,
    top: `-${shellPaddingTop}`,
    height: shellPaddingTop,
    backgroundColor: colors.background,
  },
  '@media': {
    [media.phone]: {
      top: shellPaddingTopPhone,
      '::before': {
        top: `calc(-1 * (${shellPaddingTopPhone}))`,
        height: shellPaddingTopPhone,
      },
    },
  },
})

globalStyle(`${pageHeaderStyle} + *`, {
  marginTop: '29px',
  '@media': {
    [media.phone]: {
      marginTop: '16px',
    },
  },
})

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
  transition: 'color 200ms ease',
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
      // 본문 padding 48px 기준, 사이드바 접기 버튼(top 48px, 32px) 세로 중앙과 맞춘다.
      marginTop: '-3.5px',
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
  // 제목 아래. 사이드바 홈 버튼 상단(136px)에 맞춘다.
  marginTop: '52.5px',
  borderBottom: `1px solid ${colors.gray100}`,
  '@media': {
    [media.phone]: {
      height: 'auto',
      marginTop: '16px',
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
      backgroundColor: 'transparent',
    },
  },
}])

export const gridStyle = style({
  ...cardGridResponsive,
  overflow: 'visible',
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
  borderRadius: '8px',
  selectors: {
    '&:hover': {
      color: colors.gray700,
      backgroundColor: colors.gray50,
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