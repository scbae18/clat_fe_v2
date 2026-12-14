import { createVar, globalStyle, style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'
import { mobileTopBarHeightVar } from '@/styles/layoutVars.css'

/** Matches `main` padding in MainShell.css.ts so the header sticks where it already sits. */
const shellPaddingTop = '48px'
const shellPaddingTopPhone = `calc(${mobileTopBarHeightVar} + 16px)`
/** Title block + tab row, below the shell padding. Desktop title metrics only. */
const headerBodyHeight = '127px'

export const alimtalkHeaderOffsetVar = createVar()

const kakaoHeaderYellow = '#FEE501'
const previewPanelBg = '#C9DBEA'

export const pageRoot = style({
  maxWidth: '1200px',
  vars: {
    [alimtalkHeaderOffsetVar]: `calc(${shellPaddingTop} + ${headerBodyHeight})`,
  },
  '@media': {
    [media.phone]: {
      wordBreak: 'keep-all',
      overflowWrap: 'break-word',
    },
  },
})

export const pageHeader = style({
  position: 'sticky',
  top: `calc(${shellPaddingTop} - 3.5px)`,
  zIndex: 20,
  backgroundColor: colors.background,
  paddingTop: 0,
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
      paddingTop: 0,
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

export const pageTitle = style({
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '28px',
  fontWeight: 700,
  lineHeight: '39px',
  letterSpacing: '-0.03em',
  color: colors.gray900,
  margin: 0,
  // 본문 padding 48px 기준, 사이드바 접기 버튼(top 48px, 32px) 세로 중앙과 맞춘다.
  marginTop: '-3.5px',
  // 탭 상단을 사이드바 홈 버튼 상단(136px)에 맞춘다.
  marginBottom: '52.5px',
  height: '39px',
  '@media': {
    [media.phone]: {
      marginTop: 0,
      marginBottom: '16px',
      height: 'auto',
      fontSize: fontStyles.headingLg.fontSize,
      lineHeight: '140%',
    },
  },
})

export const tabRow = style({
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

export const tabLink = style({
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
  padding: 0,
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

export const tabInactive = style({
  color: colors.gray500,
  fontWeight: 500,
})

export const deliveryBanner = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '12px 16px',
  borderRadius: '8px',
  backgroundColor: colors.warning50,
  border: `1px solid ${colors.warning200}`,
  marginBottom: '24px',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '14px',
  fontWeight: 500,
  color: colors.gray700,
  '@media': {
    [media.phone]: {
      display: 'block',
      lineHeight: 1.5,
    },
  },
})

export const settingsColumns = style({
  display: 'flex',
  gap: '24px',
  alignItems: 'flex-start',
  '@media': {
    [media.phone]: {
      flexDirection: 'column',
    },
  },
})

export const settingsFormSide = style({
  flex: '1 1 0',
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
  '@media': {
    [media.phone]: {
      width: '100%',
    },
  },
})

export const settingsCard = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '52px',
  backgroundColor: colors.gray50,
  borderRadius: '16px',
  padding: '32px',
  boxSizing: 'border-box',
  '@media': {
    [media.phone]: {
      gap: '32px',
      padding: '20px',
    },
  },
})

export const settingsSection = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
})

export const settingsTitleRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  flexWrap: 'wrap',
})

export const settingsTitle = style({
  margin: 0,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '20px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const settingsTitleHint = style({
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.03em',
  color: colors.gray500,
})

export const autoInsert = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
})

export const autoInsertHelp = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  padding: '0 3px',
})

export const autoInsertTitle = style({
  margin: 0,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.03em',
  color: colors.gray900,
})

export const autoInsertText = style({
  margin: 0,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.5,
  color: colors.gray500,
})

export const insertChipRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '6px',
})

export const insertChip = style({
  border: `1px solid ${colors.gray100}`,
  backgroundColor: colors.white,
  borderRadius: '999px',
  padding: '6px 10px 6px 8px',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.03em',
  color: colors.primary500,
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      backgroundColor: colors.primary50,
    },
  },
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
})

export const saveButton = style({
  alignSelf: 'flex-start',
  selectors: {
    '&&': {
      boxSizing: 'border-box',
      height: '36px',
      minHeight: '36px',
      padding: '8px 12px',
      borderRadius: '6px',
      letterSpacing: '-0.14px',
      lineHeight: 1.4,
    },
    '&&:not(:disabled)': {
      color: colors.white,
    },
  },
  '@media': {
    [media.phone]: {
      selectors: {
        '&&': {
          height: '44px',
          minHeight: '44px',
        },
      },
    },
  },
})

export const templateBox = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0',
  padding: '14px 16px',
  borderRadius: '12px',
  backgroundColor: colors.primary50,
  textDecoration: 'none',
  boxSizing: 'border-box',
})

export const templateBoxText = style({
  margin: 0,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '13px',
  fontWeight: 500,
  lineHeight: 1.5,
  color: colors.gray700,
})

export const templateBoxAction = style({
  margin: 0,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '13px',
  fontWeight: 700,
  lineHeight: 1.5,
  color: colors.primary500,
})

export const settingsPreview = style({
  flex: '1 1 0',
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  backgroundColor: previewPanelBg,
  borderRadius: '16px',
  padding: '32px',
  boxSizing: 'border-box',
  '@media': {
    [media.phone]: {
      width: '100%',
      padding: '20px',
    },
  },
})

export const previewHeading = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
})

export const previewHeadingTitle = style({
  margin: 0,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '20px',
  fontWeight: 700,
  lineHeight: 1.4,
  color: colors.gray900,
})

export const previewHeadingText = style({
  margin: 0,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: 1.4,
  letterSpacing: '-0.03em',
  color: colors.gray700,
})

export const previewChat = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '8px',
  minWidth: 0,
})

export const previewAvatar = style({
  width: '36px',
  height: '36px',
  borderRadius: '14px',
  backgroundColor: colors.white,
  objectFit: 'cover',
  flexShrink: 0,
})

export const previewThread = style({
  flex: '1 1 0',
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  paddingTop: '6px',
})

export const previewName = style({
  margin: 0,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '13px',
  fontWeight: 500,
  lineHeight: 1.4,
  color: colors.gray600,
})

export const previewBubbleRow = style({
  display: 'flex',
  alignItems: 'flex-end',
  gap: '8px',
  minWidth: 0,
  '@media': {
    [media.phone]: {
      flexWrap: 'wrap',
    },
  },
})

export const previewMessage = style({
  flex: '1 1 360px',
  width: 'min(360px, 100%)',
  maxWidth: '360px',
  '@media': {
    [media.phone]: {
      flex: '1 1 auto',
      width: '100%',
      maxWidth: '100%',
      minWidth: 0,
    },
  },
  backgroundColor: colors.white,
  borderRadius: '20px',
  overflow: 'hidden',
})

export const previewArrive = style({
  backgroundColor: kakaoHeaderYellow,
  padding: '12px 16px',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: 1.4,
  color: colors.gray900,
})

export const previewBody = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
  padding: '16px',
})

export const previewPhrase = style({
  margin: 0,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.5,
  color: colors.gray900,
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
})

export const previewFilled = style({
  color: colors.primary500,
  fontWeight: 700,
})

export const previewLesson = style({
  margin: 0,
  opacity: 0.54,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '13px',
  fontWeight: 500,
  lineHeight: 1.5,
  color: colors.gray700,
  whiteSpace: 'pre-wrap',
})

export const settingsCta = style({
  backgroundColor: colors.gray50,
  borderRadius: '8px',
  padding: '12px',
  textAlign: 'center',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: 1.4,
  color: colors.gray600,
})

export const previewClock = style({
  flexShrink: 0,
  margin: 0,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  color: colors.gray600,
  whiteSpace: 'nowrap',
})
