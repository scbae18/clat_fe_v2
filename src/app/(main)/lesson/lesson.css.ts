import { style, globalStyle } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { cardGridResponsive } from '@/styles/tokens/grid'
import { media } from '@/styles/tokens/breakpoints'

export const pageStyle = style({
  display: 'flex',
  flexDirection: 'column',
  '@media': {
    [media.phone]: {
      wordBreak: 'keep-all',
      overflowWrap: 'break-word',
    },
  },
})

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

export const navButtonStyle = style({
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 32,
  height: 32,
  padding: 0,
  flexShrink: 0,
  backgroundColor: colors.gray50,
  borderRadius: 4,
  color: colors.gray500,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray100,
    },
    '&:active': {
      backgroundColor: colors.gray200,
    },
  },
  '@media': {
    [media.phone]: {
      width: '44px',
      height: '44px',
      justifyContent: 'center',
      borderRadius: '12px',
      flexShrink: 0,
    },
  },
})

export const dateGridStyle = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(7, 1fr)',
  gap: '12px',
  '@media': {
    [media.phone]: {
      display: 'flex',
      gap: '6px',
      overflow: 'visible',
    },
  },
})

export const lessonGridStyle = style({
  ...cardGridResponsive,
})

globalStyle(`${lessonGridStyle} > *`, {
  minHeight: '248px',
  '@media': {
    [media.phone]: {
      minHeight: '148px',
    },
  },
})

export const sectionTitleStyle = style({
  margin: '80px 0 20px',
  '@media': {
    [media.phone]: {
      margin: '32px 0 16px',
    },
  },
})

export const weekNavStyle = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) auto minmax(0, 1fr)',
  alignItems: 'center',
  columnGap: '16px',
  // 제목 아래. 사이드바 홈 버튼 상단(136px)에 맞춘다.
  marginTop: '52.5px',
  marginBottom: '24px',
  '@media': {
    [media.phone]: {
      marginTop: '16px',
      marginBottom: '12px',
      columnGap: '8px',
    },
  },
})

export const weekNavSideStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  minWidth: 0,
  '@media': {
    [media.phone]: {
      gap: '8px',
    },
  },
})

export const weekNavSideEndStyle = style([
  weekNavSideStyle,
  {
    justifyContent: 'flex-end',
  },
])

export const weekLabelStyle = style({
  display: 'flex',
  justifyContent: 'center',
  minWidth: 0,
})

export const todayButtonStyle = style({
  flexShrink: 0,
  height: 36,
  padding: '0 12px',
  border: `1px solid ${colors.gray200}`,
  borderRadius: 8,
  backgroundColor: colors.white,
  color: colors.gray700,
  fontSize: 14,
  fontWeight: 600,
  cursor: 'pointer',
  selectors: {
    '&:hover:not(:disabled)': {
      backgroundColor: colors.gray50,
    },
    '&:disabled': {
      opacity: 1,
      cursor: 'default',
      backgroundColor: colors.disabledBg,
      color: colors.gray300,
      borderColor: 'transparent',
    },
  },
  '@media': {
    [media.phone]: {
      height: 44,
      padding: '0 10px',
      borderRadius: 12,
    },
  },
})

