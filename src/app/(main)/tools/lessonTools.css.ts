import { globalStyle, style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'
import { mobileTopBarHeightVar } from '@/styles/layoutVars.css'

/** Matches `main` padding in MainShell.css.ts so the header sticks where it already sits. */
const shellPaddingTop = '48px'
const shellPaddingTopPhone = `calc(${mobileTopBarHeightVar} + 16px)`

export const pageHeader = style({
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

globalStyle(`${pageHeader} + *`, {
  marginTop: '29px',
  '@media': {
    [media.phone]: {
      marginTop: '16px',
    },
  },
})

export const titleRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '16px',
  // 본문 padding 48px 기준, 사이드바 접기 버튼(top 48px, 32px) 세로 중앙과 맞춘다.
  marginTop: '-3.5px',
  // 탭 상단을 사이드바 홈 버튼 상단(136px)에 맞춘다.
  marginBottom: '52.5px',
  '@media': {
    [media.phone]: {
      marginTop: 0,
      marginBottom: '16px',
    },
  },
})

export const title = style({
  margin: 0,
  height: '39px',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '28px',
  fontWeight: 700,
  lineHeight: '39px',
  letterSpacing: '-0.03em',
  color: colors.gray900,
  '@media': {
    [media.phone]: {
      height: 'auto',
      fontSize: fontStyles.headingLg.fontSize,
      lineHeight: '140%',
    },
  },
})

export const tabBar = style({
  display: 'flex',
  alignItems: 'flex-end',
  boxSizing: 'border-box',
  minHeight: '45px',
  gap: '28px',
  borderBottom: `1px solid ${colors.gray100}`,
  '@media': {
    [media.phone]: {
      height: 'auto',
      flexWrap: 'wrap',
      rowGap: '8px',
    },
  },
})

export const tab = style({
  display: 'inline-flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  boxSizing: 'border-box',
  height: '38px',
  flexShrink: 0,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '20px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  textDecoration: 'none',
  color: colors.gray500,
  whiteSpace: 'nowrap',
  transition: 'color 200ms ease',
  selectors: {
    '&::after': {
      content: '""',
      display: 'block',
      height: '2px',
      width: '100%',
      backgroundColor: 'transparent',
    },
  },
  '@media': {
    [media.phone]: {
      height: 'auto',
      minHeight: '44px',
      justifyContent: 'flex-end',
    },
  },
})

export const tabActive = style({
  color: colors.primary500,
  fontWeight: 700,
  selectors: {
    '&::after': {
      backgroundColor: 'transparent',
    },
  },
})

export const saveWrap = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: '12px',
  marginLeft: 'auto',
  paddingBottom: '8px',
  minWidth: 0,
  '@media': {
    [media.phone]: {
      flexWrap: 'wrap',
      paddingBottom: '4px',
    },
  },
})

export const unsaved = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  minWidth: 0,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray700,
  whiteSpace: 'nowrap',
})

export const unsavedDot = style({
  width: '6px',
  height: '6px',
  borderRadius: '50%',
  backgroundColor: colors.primary500,
  flexShrink: 0,
})

export const lead = style({
  margin: '0 0 20px',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray600,
})

globalStyle(`${pageHeader} + ${lead}`, {
  marginTop: '29px',
  '@media': {
    [media.phone]: {
      marginTop: '16px',
    },
  },
})
