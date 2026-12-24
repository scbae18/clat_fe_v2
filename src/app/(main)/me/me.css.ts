import { style, globalStyle } from '@vanilla-extract/css'
import { colors, hoverDim } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'
import { zIndex } from '@/styles/tokens/zIndex'

const rowBorder = `1px solid ${colors.gray75}`

export const pageRoot = style({
  width: '100%',
  '@media': {
    [media.phone]: {
      wordBreak: 'keep-all',
      overflowWrap: 'break-word',
    },
  },
})

export const pageTitle = style({
  // 본문 padding 48px 기준, 사이드바 접기 버튼(top 48px, 32px) 세로 중앙과 맞춘다.
  // 아래 52.3px: 프로필 칸·프로필 제목 상단을 사이드바 홈 버튼 상단(136px)에 맞춘다.
  margin: '-3.5px 0 52.3px',
  fontSize: fontStyles.display.fontSize,
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray900,
  '@media': {
    [media.phone]: {
      marginTop: 0,
      marginBottom: '24px',
      fontSize: fontStyles.headingLg.fontSize,
    },
  },
})

export const pageBody = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '40px',
  '@media': {
    [media.tablet]: {
      flexDirection: 'column',
      gap: '28px',
    },
  },
})

export const pageContent = style({
  flex: 1,
  minWidth: 0,
  maxWidth: '680px',
  display: 'flex',
  flexDirection: 'column',
  gap: '74px',
  '@media': {
    [media.tablet]: {
      width: '100%',
      maxWidth: 'none',
      gap: '48px',
    },
  },
})

export const identityCard = style({
  flexShrink: 0,
  boxSizing: 'border-box',
  backgroundColor: colors.white,
  border: `1px solid ${colors.gray200}`,
  borderRadius: '16px',
  padding: '50px 62px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '22px',
  '@media': {
    [media.phone]: {
      width: '100%',
      padding: '32px 20px',
    },
  },
})

export const identityAvatar = style({
  width: '128px',
  height: '128px',
  borderRadius: '64px',
  backgroundColor: colors.primary100,
  color: colors.primary500,
  fontSize: '52px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '@media': {
    [media.phone]: {
      width: '96px',
      height: '96px',
      fontSize: '40px',
    },
  },
})

export const identityNameBlock = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '8px',
})

export const identityName = style({
  margin: 0,
  fontSize: fontStyles.headingLg.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray900,
  textAlign: 'center',
})

export const planChip = style({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '26px',
  padding: '3px 8px',
  borderRadius: '99px',
  backgroundColor: colors.primary100,
  color: colors.primary500,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
})

export const planChipEmpty = style([
  planChip,
  {
    minWidth: '52px',
  },
])

export const identityContact = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '4px',
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 400,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray600,
  textAlign: 'center',
  wordBreak: 'break-all',
})

globalStyle(`${identityContact} p`, {
  margin: 0,
})

export const section = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

export const sectionHead = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
})

export const sectionTitle = style({
  margin: 0,
  fontSize: fontStyles.headingMd.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray900,
})

export const accountTitle = style([
  sectionTitle,
  {
    fontSize: fontStyles.headingSm.fontSize,
  },
])

export const row = style({
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  padding: '18px 0',
  borderTop: rowBorder,
  '@media': {
    [media.phone]: {
      flexWrap: 'wrap',
    },
  },
})

export const rowLabel = style({
  flexShrink: 0,
  width: '148px',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 400,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray600,
})

export const rowMain = style({
  flex: 1,
  minWidth: 0,
})

export const rowValue = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray900,
  wordBreak: 'break-all',
})

export const rowValueStack = style({
  flex: 1,
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
})

export const valueLine = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  flexWrap: 'wrap',
})

export const rowHint = style({
  margin: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray600,
})

export const pastDueActions = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
  marginTop: '4px',
})

export const usageHead = style({
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: '12px',
  minHeight: '20px',
})

export const usageRatio = style({
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray500,
})

export const usageTrack = style({
  width: '100%',
  height: '8px',
  borderRadius: '4px',
  backgroundColor: colors.gray75,
  overflow: 'hidden',
})

export const usageFill = style({
  height: '8px',
  borderRadius: '4px',
  backgroundColor: colors.primary500,
})

export const pillRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  flexShrink: 0,
})

const pillBase = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxSizing: 'border-box',
  height: '34px',
  padding: '6px 16px',
  borderRadius: '999px',
  fontSize: fontStyles.bodyMd.fontSize,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  textDecoration: 'none',
  cursor: 'pointer',
  fontFamily: 'Pretendard, sans-serif',
  whiteSpace: 'nowrap',
  selectors: {
    '&:disabled': {
      opacity: 0.45,
      cursor: 'not-allowed',
    },
  },
  '@media': {
    [media.phone]: {
      height: '44px',
      minHeight: '44px',
    },
  },
} as const

export const primaryPill = style({
  ...pillBase,
  border: 'none',
  backgroundColor: colors.primary500,
  color: colors.white,
  fontWeight: 700,
  selectors: {
    ...pillBase.selectors,
    '&:hover:not(:disabled)': {
      backgroundColor: colors.primary600,
    },
    '&:active:not(:disabled)': {
      backgroundColor: colors.primary800,
    },
  },
})

export const quietPill = style({
  ...pillBase,
  border: `1px solid ${colors.gray100}`,
  backgroundColor: colors.gray50,
  color: colors.gray600,
  fontWeight: 500,
  selectors: {
    ...pillBase.selectors,
    '&:hover:not(:disabled)': {
      backgroundColor: colors.gray100,
    },
    '&:active:not(:disabled)': {
      backgroundColor: colors.gray200,
    },
  },
})

export const iconPill = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '36px',
  height: '36px',
  borderRadius: '18px',
  border: 'none',
  backgroundColor: 'transparent',
  color: colors.gray600,
  textDecoration: 'none',
  cursor: 'pointer',
  padding: 0,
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
      width: '44px',
      height: '44px',
    },
  },
})

export const infoChip = style({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '3px 8px',
  borderRadius: '6px',
  backgroundColor: colors.primary100,
  color: colors.primary500,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
})

export const mutedChip = style({
  display: 'inline-flex',
  alignItems: 'center',
  flexShrink: 0,
  padding: '3px 8px',
  borderRadius: '6px',
  backgroundColor: colors.gray50,
  color: colors.gray500,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
})

export const failChip = style([
  mutedChip,
  {
    backgroundColor: colors.error50,
    color: colors.error500,
  },
])

export const cardMark = style({
  flexShrink: 0,
  color: colors.gray700,
})

export const invoiceRow = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.1fr) 118px max-content minmax(0, 1.4fr)',
  alignItems: 'center',
  gap: '16px',
  padding: '16px 0',
  borderTop: rowBorder,
  '@media': {
    [media.phone]: {
      gridTemplateColumns: '1fr',
      gap: '8px',
    },
  },
})

export const invoiceTrail = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  flexWrap: 'wrap',
  gap: '12px',
  minWidth: 0,
})

export const invoiceName = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray600,
})

export const invoiceDate = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 400,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray600,
})

export const invoiceAmount = style({
  flexShrink: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray700,
  textAlign: 'right',
})

export const invoiceMeta = style({
  minWidth: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray500,
  textAlign: 'right',
})

export const chevronLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: colors.gray500,
  textDecoration: 'none',
  '@media': {
    [media.phone]: {
      width: '44px',
      height: '44px',
      flexShrink: 0,
    },
  },
})

export const noticeRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  padding: '14px 0',
  borderTop: rowBorder,
  color: colors.gray600,
})

export const noticeCopy = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  minWidth: 0,
})

export const noticeTitle = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray900,
})

export const noticeSub = style({
  margin: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray600,
  wordBreak: 'break-all',
})

export const dangerRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  minHeight: '81px',
  padding: '18px 0',
  borderTop: rowBorder,
  '@media': {
    [media.phone]: {
      flexWrap: 'wrap',
    },
  },
})

export const dangerCopy = style({
  flex: 1,
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
})

export const dangerTitle = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.error500,
})

export const dangerDesc = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray600,
})

export const dangerPill = style({
  ...pillBase,
  border: 'none',
  backgroundColor: colors.error50,
  color: colors.error500,
  fontWeight: 700,
  selectors: {
    '&:hover:not(:disabled)': {
      backgroundImage: hoverDim[8],
    },
    '&:active:not(:disabled)': {
      backgroundImage: hoverDim[16],
    },
  },
})

export const iconButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '24px',
  height: '24px',
  padding: 0,
  border: 'none',
  background: 'none',
  cursor: 'pointer',
  flexShrink: 0,
  borderRadius: '8px',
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
      width: '44px',
      height: '44px',
    },
  },
})

export const editActions = style({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '8px',
})

export const input = style({
  width: '100%',
  height: '40px',
  padding: '0 14px',
  borderRadius: '10px',
  border: `1px solid ${colors.gray100}`,
  background: colors.white,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  color: colors.gray900,
  outline: 'none',
  letterSpacing: '-0.03em',
  boxSizing: 'border-box',
  transition: 'border-color 0.15s',
  selectors: {
    '&:focus': {
      borderColor: colors.primary400,
    },
    '&::placeholder': {
      color: colors.gray300,
    },
  },
  '@media': {
    [media.phone]: {
      height: '48px',
      fontSize: '16px',
      scrollMarginTop: '16px',
      scrollMarginBottom: '35vh',
    },
  },
})

export const sectionDesc = style({
  margin: '6px 0 0',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray500,
  '@media': {
    [media.phone]: {
      wordBreak: 'keep-all',
      overflowWrap: 'break-word',
    },
  },
})

export const fieldLabel = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 600,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray700,
  whiteSpace: 'nowrap',
})

export const modalFieldStack = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  marginTop: '8px',
})

export const modalField = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

export const errorText = style({
  margin: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.error500,
})

export const modalActions = style({
  display: 'flex',
  gap: '8px',
  marginTop: '24px',
  '@media': {
    [media.phone]: {
      flexDirection: 'column-reverse',
    },
  },
})

globalStyle(`${modalActions} > *`, {
  '@media': {
    [media.phone]: {
      width: '100%',
    },
  },
})

export const cardMenuWrap = style({
  position: 'relative',
  flexShrink: 0,
})

export const cardMenu = style({
  position: 'absolute',
  top: 'calc(100% + 4px)',
  right: 0,
  zIndex: zIndex.tooltip,
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  minWidth: '196px',
  padding: '6px',
  borderRadius: '8px',
  border: `1px solid ${colors.gray200}`,
  backgroundColor: colors.white,
  boxShadow: '0 10px 12px rgba(20, 24, 60, 0.14)',
  boxSizing: 'border-box',
})

export const cardMenuItem = style({
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  height: '36px',
  padding: '0 10px',
  border: 'none',
  borderRadius: '8px',
  backgroundColor: 'transparent',
  color: colors.gray900,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  textAlign: 'left',
  cursor: 'pointer',
  selectors: {
    '&:hover:not(:disabled)': {
      backgroundColor: colors.gray50,
    },
    '&:disabled': {
      color: colors.gray300,
      cursor: 'not-allowed',
      backgroundColor: 'transparent',
    },
  },
  '@media': {
    [media.phone]: {
      height: '44px',
      minHeight: '44px',
    },
  },
})

export const cardMenuDanger = style({
  color: colors.error500,
})

export const cardMenuHint = style({
  margin: 0,
  padding: '4px 10px 8px',
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const planModal = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  maxWidth: '100%',
  '@media': {
    [media.phone]: {
      wordBreak: 'keep-all',
      overflowWrap: 'break-word',
    },
  },
})

export const planModalHead = style({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: '16px',
  marginBottom: '6px',
  flexWrap: 'wrap',
})

export const planHeadActions = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  flexShrink: 0,
})

export const cycleToggle = style({
  display: 'flex',
  padding: '4px',
  borderRadius: '999px',
  background: colors.gray50,
})

const cycleBtn = {
  border: 'none',
  borderRadius: '999px',
  padding: '8px 14px',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  transition: 'background 180ms ease, color 180ms ease, box-shadow 180ms ease',
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
} as const

export const cycleOn = style({
  ...cycleBtn,
  background: colors.white,
  color: colors.primary500,
  boxShadow: '0 1px 2px rgba(16, 24, 40, 0.06)',
})

export const cycleOff = style({
  ...cycleBtn,
  background: 'transparent',
  color: colors.gray500,
  selectors: {
    '&:hover': {
      background: colors.gray100,
    },
    '&:active': {
      background: colors.gray200,
    },
  },
})

export const planBack = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: 0,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  color: colors.gray900,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '28px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  borderRadius: '8px',
  selectors: {
    '&:hover': {
      background: colors.gray50,
    },
    '&:active': {
      background: colors.gray100,
    },
  },
})

export const planModalTitle = style({
  margin: 0,
  fontSize: '28px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const planModalSubtitle = style({
  margin: '3px 0 0',
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const planModalClose = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '24px',
  height: '24px',
  padding: 0,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  flexShrink: 0,
  borderRadius: '8px',
  ':hover': {
    backgroundColor: colors.gray50,
  },
  ':active': {
    backgroundColor: colors.gray100,
  },
  '@media': {
    [media.phone]: {
      width: '44px',
      height: '44px',
    },
  },
})

export const planCardRow = style({
  display: 'flex',
  gap: '12px',
  alignItems: 'stretch',
  overflowX: 'auto',
  '@media': {
    [media.phone]: {
      paddingBottom: '4px',
    },
  },
})

const planCardBase = {
  display: 'flex',
  flexDirection: 'column',
  flex: '1 0 0',
  minWidth: '180px',
  minHeight: '440px',
  '@media': {
    '(max-height: 820px)': {
      minHeight: 0,
    },
  },
  padding: '21px 19px 19px',
  borderRadius: '18px',
  background: colors.white,
  boxSizing: 'border-box',
} as const

export const planCard = style({
  ...planCardBase,
  border: `1px solid ${colors.gray75}`,
})

export const planCardRecommended = style({
  ...planCardBase,
  border: `1.5px solid ${colors.primary300}`,
  background: `linear-gradient(180deg, ${colors.primary50} 0%, ${colors.white} 70%)`,
})

export const planCardTop = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px',
  minHeight: '28px',
})

export const planCardName = style({
  margin: 0,
  fontSize: '24px',
  fontWeight: 600,
  lineHeight: 1.3,
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const planBadgeCurrent = style({
  flexShrink: 0,
  padding: '3px 8px',
  borderRadius: '999px',
  background: colors.gray50,
  color: colors.gray700,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
})

export const planBadgeRecommend = style({
  flexShrink: 0,
  padding: '3px 8px',
  borderRadius: '999px',
  background: colors.primary200,
  color: colors.primary500,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
})

export const planPriceRow = style({
  display: 'flex',
  alignItems: 'flex-end',
  gap: '2px',
  marginTop: '16px',
})

export const planPriceNum = style({
  fontSize: '40px',
  fontWeight: 700,
  lineHeight: 1.3,
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const planPriceUnit = style({
  marginBottom: '6px',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
  whiteSpace: 'nowrap',
})

export const planPriceEquiv = style({
  margin: '4px 0 0',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

const planActionBase = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '36px',
  marginTop: '18px',
  padding: '8px 12px',
  borderRadius: '6px',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  ':disabled': {
    cursor: 'default',
  },
  '@media': {
    [media.phone]: {
      height: '44px',
      minHeight: '44px',
    },
  },
} as const

export const planBtnDown = style({
  ...planActionBase,
  border: `1px solid ${colors.gray100}`,
  background: colors.white,
  color: colors.gray700,
  ':hover': {
    background: colors.gray50,
  },
  ':active': {
    background: colors.gray100,
  },
  ':disabled': {
    ...planActionBase[':disabled'],
    background: colors.white,
  },
})

export const planBtnCurrent = style({
  ...planActionBase,
  border: 'none',
  background: colors.gray50,
  color: colors.gray700,
})

export const planBtnUp = style({
  ...planActionBase,
  border: `1px solid ${colors.primary500}`,
  background: colors.white,
  color: colors.primary500,
  ':hover': {
    background: colors.gray50,
  },
  ':active': {
    background: colors.gray100,
  },
  ':disabled': {
    ...planActionBase[':disabled'],
    background: colors.white,
  },
})

export const planBtnSolid = style({
  ...planActionBase,
  border: 'none',
  background: colors.primary500,
  color: colors.white,
  ':hover': {
    background: colors.primary600,
  },
  selectors: {
    '&:active:not(:disabled)': {
      background: colors.primary800,
    },
  },
  ':disabled': {
    ...planActionBase[':disabled'],
    background: colors.primary500,
  },
})

export const planDivider = style({
  height: '1px',
  margin: '20px 0',
  background: colors.gray100,
  border: 'none',
})

export const planFeatureList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '18px',
  margin: 0,
  padding: 0,
  listStyle: 'none',
})

export const planFeature = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  minWidth: 0,
})

export const planFeatureIcon = style({
  display: 'inline-flex',
  flexShrink: 0,
  color: colors.primary500,
})

export const planFeatureIconMuted = style({
  display: 'inline-flex',
  flexShrink: 0,
  color: colors.gray500,
})

export const planFeatureText = style({
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const planFeatureMuted = style({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const planUsage = style({
  marginTop: 'auto',
  padding: '8px 10px',
  borderRadius: '10px',
  background: colors.gray50,
})

export const planUsageLabel = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const planUsageLine = style({
  margin: '3px 0 0',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const planUsageTrack = style({
  height: '6px',
  marginTop: '8px',
  borderRadius: '3px',
  background: colors.gray100,
  overflow: 'hidden',
})

export const planUsageFill = style({
  height: '6px',
  borderRadius: '3px',
  background: colors.primary500,
})

export const planFoot = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
})

export const planTestPay = style({
  alignSelf: 'flex-start',
  marginBottom: '8px',
})

export const planHelpLink = style({
  alignSelf: 'flex-start',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.primary500,
  textDecoration: 'none',
  ':hover': {
    textDecoration: 'underline',
  },
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      minHeight: '44px',
    },
  },
})

export const planFootNote = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const planBenefit = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '8px',
  width: '100%',
})

export const checkoutGrid = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) 320px',
  gap: '28px',
  alignItems: 'start',
  '@media': {
    [media.phone]: {
      gridTemplateColumns: '1fr',
    },
  },
})

export const checkoutCol = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '22px',
  minWidth: 0,
})

export const checkoutLabel = style({
  margin: '0 0 8px',
  fontSize: '13px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray700,
})

export const selectedPlan = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  padding: '16px 18px',
  borderRadius: '12px',
  background: colors.gray50,
})

export const selectedPlanName = style({
  margin: 0,
  fontSize: '20px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const selectedPlanMeta = style({
  margin: '2px 0 0',
  fontSize: '13px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const changePlanLink = style({
  flexShrink: 0,
  padding: 0,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.primary500,
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      minHeight: '44px',
      padding: '0 4px',
    },
  },
})

export const cycleChoices = style({
  display: 'flex',
  gap: '12px',
})

const cycleChoiceBase = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  flex: '1 1 0',
  minWidth: 0,
  padding: '14px 16px',
  borderRadius: '12px',
  textAlign: 'left',
  cursor: 'pointer',
  fontFamily: 'Pretendard, sans-serif',
  background: colors.white,
} as const

const cycleChoiceDisabled = {
  cursor: 'default',
  opacity: 0.45,
} as const

export const cycleChoiceOn = style({
  ...cycleChoiceBase,
  border: `1.5px solid ${colors.primary500}`,
  background: colors.primary50,
  selectors: {
    '&:hover:not(:disabled)': {
      background: colors.primary50,
    },
    '&:active:not(:disabled)': {
      background: colors.primary100,
    },
    '&:disabled': cycleChoiceDisabled,
  },
})

export const cycleChoiceOff = style({
  ...cycleChoiceBase,
  border: `1px solid ${colors.gray100}`,
  selectors: {
    '&:hover:not(:disabled)': {
      background: colors.gray50,
    },
    '&:active:not(:disabled)': {
      background: colors.gray100,
    },
    '&:disabled': cycleChoiceDisabled,
  },
})

export const choiceRadio = style({
  width: '18px',
  height: '18px',
  borderRadius: '50%',
  border: `2px solid ${colors.gray200}`,
  flexShrink: 0,
  boxSizing: 'border-box',
  selectors: {
    '&[data-on="true"]': {
      border: `5px solid ${colors.primary500}`,
    },
  },
})

export const choiceTitle = style({
  display: 'block',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const choicePrice = style({
  display: 'block',
  marginTop: '2px',
  fontSize: '13px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const couponRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
})

export const couponInput = style({
  flex: 1,
  minWidth: 0,
})

export const couponHint = style({
  margin: '8px 0 0',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const payMethod = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  width: '100%',
  padding: '16px 18px',
  borderRadius: '12px',
  border: `1.5px solid ${colors.primary500}`,
  background: colors.white,
  cursor: 'default',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '15px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray900,
  textAlign: 'left',
})

export const summaryCard = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  padding: '22px 20px',
  borderRadius: '16px',
  background: colors.gray50,
})

export const summaryTitle = style({
  margin: 0,
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const summaryLine = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray700,
})

export const summaryDivider = style({
  height: '1px',
  margin: 0,
  border: 'none',
  background: colors.gray100,
})

export const summaryTodayLabel = style({
  margin: 0,
  fontSize: '13px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray700,
})

export const summaryToday = style({
  margin: '4px 0 0',
  fontSize: '32px',
  fontWeight: 700,
  lineHeight: 1.3,
  letterSpacing: '-0.02em',
  color: colors.primary500,
})

export const summaryNote = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.5,
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const summaryNotes = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
})

export const emptyState = style({
  padding: '48px 16px',
  textAlign: 'center',
  color: colors.gray500,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
})
