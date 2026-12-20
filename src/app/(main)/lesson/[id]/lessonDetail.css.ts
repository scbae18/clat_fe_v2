import { style, globalStyle, keyframes } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'
import { zIndex } from '@/styles/tokens/zIndex'
import { sidebarWidthVar, bottomNavHeightVar } from '@/styles/layoutVars.css'

export const pageStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '60px',
  paddingBottom: '80px',
  '@media': {
    [media.phone]: {
      gap: '32px',
      paddingBottom: '24px',
      wordBreak: 'keep-all',
      overflowWrap: 'break-word',
    },
  },
})

export const headerStyle = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '12px',
  // 본문 padding 48px 기준, 사이드바 접기 버튼(top 48px, 32px) 세로 중앙과 맞춘다.
  marginTop: '-3.5px',
  '@media': {
    [media.phone]: {
      flexWrap: 'wrap',
      alignItems: 'flex-start',
      marginTop: 0,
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
  flexShrink: 0,
  borderRadius: '8px',
  selectors: {
    '&:hover': {
      color: colors.gray700,
      backgroundColor: colors.gray50,
    },
    '&:active': {
      backgroundColor: colors.gray100,
    },
  },
  '@media': {
    [media.phone]: {
      width: '44px',
      height: '44px',
      justifyContent: 'center',
      marginLeft: '-10px',
    },
  },
})

export const headerLeftStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  '@media': {
    [media.phone]: {
      flex: '1 1 100%',
      minWidth: 0,
      flexWrap: 'wrap',
      rowGap: '8px',
    },
  },
})

export const headerTitleStyle = style({
  '@media': {
    [media.phone]: {
      minWidth: 0,
      overflowWrap: 'anywhere',
    },
  },
})

export const attendanceButtonStyle = style({
  letterSpacing: '-0.03em',
  lineHeight: '1.4',
})

export const headerButtonGroupStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  flexWrap: 'wrap',
  '@media': {
    [media.phone]: {
      width: '100%',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
    },
  },
})

globalStyle(`${headerButtonGroupStyle} > *`, {
  '@media': {
    [media.phone]: {
      width: '100%',
      minWidth: 0,
    },
  },
})

export const autoSaveHintStyle = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  lineHeight: '20px',
  color: colors.primary500,
  letterSpacing: '-0.03em',
  whiteSpace: 'nowrap',
  '@media': {
    [media.phone]: {
      width: 'auto',
      gridColumn: '1 / -1',
      justifySelf: 'start',
      whiteSpace: 'normal',
    },
  },
})

export const footerStyle = style({
  position: 'fixed',
  bottom: bottomNavHeightVar,
  left: sidebarWidthVar,
  right: 0,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '16px 48px',
  backgroundColor: colors.primary100,
  borderTop: `1px solid ${colors.gray100}`,
  zIndex: zIndex.footer,
  '@media': {
    [media.phone]: {
      padding: '12px 16px',
      gap: '12px',
      flexDirection: 'column',
      alignItems: 'stretch',
    },
  },
})

export const sectionStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
})

globalStyle(`${headerStyle} + ${sectionStyle}`, {
  // 공통 내용 제목 상단을 사이드바 홈 버튼 상단(136px)에 맞춘다.
  marginTop: '-7.7px',
  '@media': {
    [media.phone]: {
      marginTop: 0,
    },
  },
})

export const individualTitleStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
})

export const individualHintStyle = style({
  margin: 0,
})

export const templateSectionStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

export const templateLabelRowStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  '@media': {
    [media.phone]: {
      flexWrap: 'wrap',
    },
  },
})

export const templateChipGroupStyle = style({
  display: 'flex',
  gap: '8px',
  '@media': {
    [media.phone]: {
      flexWrap: 'wrap',
    },
  },
})

const shimmer = keyframes({
  '0%, 100%': { opacity: 1 },
  '50%': { opacity: 0.4 },
})

export const skeletonSectionStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
})

export const skeletonTableStyle = style({
  width: '100%',
  borderRadius: '8px',
  overflow: 'hidden',
  border: `1px solid ${colors.gray100}`,
  display: 'flex',
  flexDirection: 'column',
})

export const skeletonRowStyle = style({
  height: '48px',
  backgroundColor: colors.gray100,
  animation: `${shimmer} 1.5s ease-in-out infinite`,
  selectors: {
    '& + &': {
      borderTop: `1px solid ${colors.white}`,
    },
  },
})

export const templateChipRecipe = recipe({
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
        selectors: {
          '&:hover': {
            backgroundColor: colors.primary100,
          },
          '&:active': {
            backgroundColor: colors.primary200,
          },
        },
      },
      false: {
        backgroundColor: colors.white,
        border: `1px solid ${colors.gray100}`,
        color: colors.gray500,
        selectors: {
          '&:hover': {
            backgroundColor: colors.gray50,
          },
          '&:active': {
            backgroundColor: colors.gray100,
          },
        },
      },
    },
  },
  defaultVariants: {
    selected: false,
  },
})

export const templateChipButtonStyle = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '4px',
  height: '36px',
  padding: '8px 16px',
  borderRadius: '8px',
  border: `1px solid ${colors.gray100}`,
  backgroundColor: colors.white,
  color: colors.gray500,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: fontStyles.titleSm.fontSize,
  fontWeight: fontStyles.titleSm.fontWeight,
  cursor: 'pointer',
  letterSpacing: '-0.01em',
  lineHeight: '140%',
  flexShrink: 0,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
    '&:active': {
      backgroundColor: colors.gray100,
    },
  },
  '@media': {
    [media.phone]: {
      gridColumn: '1 / -1',
      width: '100%',
      maxWidth: '100%',
      height: '44px',
      minHeight: '44px',
    },
  },
})