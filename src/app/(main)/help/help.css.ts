import { globalStyle, style } from '@vanilla-extract/css'
import { colors, hoverDim } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'
import { mobileTopBarHeightVar } from '@/styles/layoutVars.css'

const line = '#EAEBEF'
const tint = '#ECEFFD'
const pageBg = '#F8F9FB'
const kakao = '#FEE501'
const track = '-0.03em'

/** Matches `main` padding in MainShell.css.ts so the header sticks where it already sits. */
const shellPaddingTop = '48px'
const shellPaddingTopPhone = `calc(${mobileTopBarHeightVar} + 16px)`

export const page = style({
  display: 'flex',
  flexDirection: 'column',
  maxWidth: '1200px',
  minHeight: 'calc(100dvh - 96px)',
  backgroundColor: pageBg,
  '@media': {
    [media.phone]: {
      margin: '-16px -16px 0',
      padding: '16px 16px 0',
      maxWidth: 'none',
      minHeight: 'auto',
      wordBreak: 'keep-all',
      overflowWrap: 'break-word',
    },
  },
})

export const header = style({
  position: 'sticky',
  top: shellPaddingTop,
  zIndex: 20,
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: pageBg,
  '::before': {
    content: '""',
    position: 'absolute',
    left: 0,
    right: 0,
    top: `-${shellPaddingTop}`,
    height: shellPaddingTop,
    backgroundColor: pageBg,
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

globalStyle(`${header} + *`, {
  marginTop: '29px',
  '@media': {
    [media.phone]: {
      marginTop: '16px',
    },
  },
})

export const title = style({
  margin: 0,
  marginTop: '32px',
  height: '39px',
  fontSize: '28px',
  fontWeight: 700,
  lineHeight: '39px',
  letterSpacing: '-0.03em',
  color: colors.gray900,
  '@media': {
    [media.phone]: {
      marginTop: 0,
      height: 'auto',
      fontSize: fontStyles.headingLg.fontSize,
      lineHeight: '140%',
    },
  },
})

globalStyle(`${header} > ${title}`, {
  // 본문 padding 48px 기준, 사이드바 접기 버튼(top 48px, 32px) 세로 중앙과 맞춘다.
  marginTop: '-3.5px',
  '@media': {
    [media.phone]: {
      marginTop: 0,
    },
  },
})

export const below = style({
  display: 'flex',
  flexDirection: 'column',
})

export const tabsBar = style({
  // 탭 상단을 사이드바 홈 버튼 상단(136px)에 맞춘다.
  marginTop: '52.5px',
  '@media': {
    [media.phone]: {
      marginTop: '16px',
    },
  },
})

export const tabs = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'flex-end',
  boxSizing: 'border-box',
  height: '39px',
  gap: '28px',
  borderBottom: `1px solid ${colors.gray100}`,
  overflowX: 'auto',
  '@media': {
    [media.phone]: {
      height: 'auto',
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
  margin: 0,
  padding: 0,
  border: 'none',
  background: 'transparent',
  color: colors.gray500,
  fontSize: '20px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  transition: 'color 200ms ease',
  selectors: {
    '&::after': {
      content: '""',
      display: 'block',
      height: '2px',
      width: '100%',
      backgroundColor: 'transparent',
    },
    '&[data-active="true"]': {
      color: colors.primary500,
      fontWeight: 700,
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

export const layout = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) 340px',
  gap: '24px',
  alignItems: 'start',
  '@media': {
    [media.tablet]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const mainColumn = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  minWidth: 0,
})

export const card = style({
  backgroundColor: colors.white,
  border: `1px solid ${line}`,
  borderRadius: '16px',
  padding: '24px',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
})

export const noticeCard = style({
  padding: '20px',
})

export const sectionHead = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  paddingBottom: '8px',
})

export const sectionTitle = style({
  margin: 0,
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray900,
})

export const seeAll = style({
  border: 'none',
  background: 'transparent',
  padding: 0,
  color: colors.gray500,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: track,
  cursor: 'pointer',
  textDecoration: 'none',
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      minHeight: '44px',
    },
  },
})

export const noticeItem = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '4px',
  width: '100%',
  padding: '12px 0',
  border: 'none',
  borderTop: `1px solid ${line}`,
  background: 'transparent',
  textAlign: 'left',
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
})

export const noticeStatic = style({
  cursor: 'default',
})

export const pin = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.primary500,
})

export const noticeDate = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray500,
})

export const noticeTitle = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray900,
})

export const noticeBody = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray700,
  whiteSpace: 'pre-wrap',
})

export const updateBlock = style({
  borderTop: `1px solid ${line}`,
  padding: '14px 0',
})

export const updateDate = style({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray500,
})

export const updateHit = style({
  display: 'grid',
  gridTemplateColumns: 'auto minmax(0, 1fr) 18px',
  columnGap: '16px',
  alignItems: 'start',
  width: '100%',
  border: 'none',
  background: 'transparent',
  padding: 0,
  textAlign: 'left',
  cursor: 'pointer',
  color: 'inherit',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
})

export const updateCopy = style({
  display: 'flex',
  flex: 1,
  flexDirection: 'column',
  gap: '2px',
  minWidth: 0,
})

export const updateTitle = style({
  margin: 0,
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray900,
})

export const updateSub = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray500,
})

export const chevron = style({
  width: '18px',
  height: '18px',
  color: colors.gray500,
  display: 'flex',
  transition: 'transform 0.15s ease',
})

export const chevronOpen = style({
  transform: 'rotate(180deg)',
})

export const updateDetails = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  marginTop: '16px',
  width: '100%',
})

export const updateItem = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '12px',
  padding: '16px',
  borderRadius: '12px',
  backgroundColor: colors.gray50,
})

export const updateIndex = style({
  flexShrink: 0,
  width: '28px',
  height: '28px',
  borderRadius: '8px',
  backgroundColor: colors.primary100,
  color: colors.primary500,
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '28px',
  textAlign: 'center',
})

export const updateItemBody = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  minWidth: 0,
  flex: 1,
})

export const updateItemTitle = style({
  fontSize: '16px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray900,
})

export const updateItemDesc = style({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.65,
  letterSpacing: track,
  color: colors.gray500,
  whiteSpace: 'pre-wrap',
})

export const shot = style({
  width: '100%',
  height: 'auto',
  marginTop: '8px',
  borderRadius: '8px',
  display: 'block',
  backgroundColor: colors.white,
  border: `1px solid ${colors.gray75}`,
})

export const startCopy = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  minWidth: 0,
  flex: 1,
})

export const startCard = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '16px',
  width: '100%',
  padding: '20px',
  borderRadius: '12px',
  backgroundColor: tint,
  '@media': {
    [media.phone]: {
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
  },
})

export const startKicker = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.primary500,
})

export const startTitle = style({
  margin: 0,
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray900,
})

export const guideButton = style({
  flexShrink: 0,
  border: 'none',
  borderRadius: '10px',
  backgroundColor: colors.primary500,
  color: colors.white,
  padding: '10px 16px',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: track,
  cursor: 'pointer',
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
  selectors: {
    '&:hover:not(:disabled)': { backgroundColor: colors.primary600 },
    '&:active:not(:disabled)': { backgroundColor: colors.primary800 },
    '&:disabled': {
      backgroundColor: colors.gray300,
      color: colors.gray100,
      cursor: 'not-allowed',
    },
  },
})

export const manualRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  width: '100%',
  padding: '14px 0',
  border: 'none',
  borderTop: `1px solid ${line}`,
  background: 'transparent',
  textAlign: 'left',
  cursor: 'pointer',
  selectors: {
    '&:first-of-type': {
      borderTop: 'none',
    },
    '&:disabled': {
      cursor: 'not-allowed',
    },
    '&:hover:not(:disabled)': {
      backgroundColor: colors.gray50,
    },
  },
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
})

export const stepLabel = style({
  flexShrink: 0,
  minWidth: '58px',
  whiteSpace: 'nowrap',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.primary500,
})

export const minute = style({
  flexShrink: 0,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray500,
})

export const faqGroup = style({
  margin: 0,
  padding: '16px 0 4px',
  fontSize: '13px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray500,
})

export const faqGroupLead = style({
  paddingTop: '4px',
})

export const faqFilters = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
  padding: '4px 0 8px',
})

export const faqFilter = style({
  minHeight: '40px',
  padding: '0 14px',
  borderRadius: '99px',
  border: `1px solid ${line}`,
  backgroundColor: colors.white,
  color: colors.gray900,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: track,
  cursor: 'pointer',
  transition: 'background-color 180ms ease, border-color 180ms ease, color 180ms ease',
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
  selectors: {
    '&[data-active="true"]': {
      backgroundColor: colors.primary500,
      borderColor: colors.primary500,
      color: colors.white,
    },
    '&:hover:not([data-active="true"])': {
      backgroundColor: colors.gray50,
    },
  },
})

export const faqBlock = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  padding: '16px 0',
  borderTop: `1px solid ${line}`,
})

export const faqHit = style({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  width: '100%',
  border: 'none',
  background: 'transparent',
  padding: 0,
  textAlign: 'left',
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
})

export const qMark = style({
  flexShrink: 0,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.primary500,
})

export const faqQuestion = style({
  flex: 1,
  minWidth: 0,
  margin: 0,
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray900,
})

export const answer = style({
  margin: 0,
  padding: '16px',
  borderRadius: '10px',
  backgroundColor: colors.gray50,
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray700,
})

export const answerText = style({
  margin: 0,
})

export const planTableWrap = style({
  marginTop: '12px',
  overflowX: 'auto',
})

export const planTable = style({
  width: '100%',
  minWidth: '480px',
  borderCollapse: 'collapse',
  fontSize: '13px',
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray700,
})

export const planTh = style({
  textAlign: 'left',
  fontWeight: 700,
  padding: '8px 10px',
  borderBottom: `1px solid ${line}`,
  color: colors.gray900,
  whiteSpace: 'nowrap',
})

export const planTd = style({
  padding: '8px 10px',
  borderBottom: `1px solid ${colors.gray75}`,
  whiteSpace: 'nowrap',
})

export const rail = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
})

export const inquiryCard = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  padding: '20px',
  backgroundColor: colors.white,
  border: `1px solid ${line}`,
  borderRadius: '16px',
})

export const inquiryTitle = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray900,
})

export const inquiryBody = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray700,
})

export const kakaoLink = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  padding: '12px 16px',
  borderRadius: '10px',
  backgroundColor: kakao,
  color: colors.gray900,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: track,
  textDecoration: 'none',
  selectors: {
    '&:hover': { backgroundImage: hoverDim[8] },
    '&:active': { backgroundImage: hoverDim[16] },
  },
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
})

export const requestCard = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  padding: '20px',
  backgroundColor: tint,
  borderRadius: '16px',
})

export const requestTitle = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.primary500,
})

export const feedbackButton = style({
  width: '100%',
  padding: '10px 16px',
  borderRadius: '10px',
  border: `1px solid ${line}`,
  backgroundColor: colors.white,
  color: colors.gray900,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: track,
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
})

export const empty = style({
  margin: 0,
  padding: '12px 0',
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: 1.4,
  letterSpacing: track,
  color: colors.gray500,
})

export const backLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  color: colors.gray600,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: track,
  textDecoration: 'none',
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
})
