import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'
import { mobileTopBarHeightVar } from '@/styles/layoutVars.css'

export const titleRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '16px',
  marginTop: '32px',
  marginBottom: '28px',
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

export const tabBarSticky = style({
  position: 'sticky',
  top: mobileTopBarHeightVar,
  zIndex: 20,
  backgroundColor: colors.background,
  paddingBottom: '29px',
  '@media': {
    [media.phone]: {
      paddingBottom: '16px',
    },
  },
})

export const tabBar = style({
  display: 'flex',
  alignItems: 'flex-end',
  boxSizing: 'border-box',
  height: '39px',
  gap: '28px',
  borderBottom: `1px solid ${colors.gray100}`,
  '@media': {
    [media.phone]: {
      height: 'auto',
      overflowX: 'auto',
      WebkitOverflowScrolling: 'touch',
      scrollbarWidth: 'none',
      selectors: {
        '&::-webkit-scrollbar': { display: 'none' },
      },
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
      backgroundColor: colors.primary500,
    },
  },
})

export const replaySlot = style({
  marginLeft: 'auto',
  display: 'flex',
  alignItems: 'center',
  alignSelf: 'center',
  flexShrink: 0,
})

export const lead = style({
  margin: '0 0 20px',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray600,
})
