import { keyframes, style } from '@vanilla-extract/css'

import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'
import { zIndex } from '@/styles/tokens/zIndex'
import { alimtalkHeaderOffsetVar } from '../alimtalkSettings.css'

const bounceDot = keyframes({
  '0%, 80%, 100%': {
    transform: 'translateY(0) scale(0.85)',
    opacity: 0.45,
  },
  '40%': {
    transform: 'translateY(-6px) scale(1)',
    opacity: 1,
  },
})

export const layout = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
  gap: '24px',
  alignItems: 'start',
  '@media': {
    [media.tablet]: {
      gridTemplateColumns: '1fr',
    },
  },
})

export const leftColumn = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
  minWidth: 0,
})

export const previewSticky = style({
  position: 'sticky',
  top: alimtalkHeaderOffsetVar,
  alignSelf: 'start',
  minWidth: 0,
  '@media': {
    [media.tablet]: {
      position: 'static',
    },
  },
})

const pretendard = 'Pretendard, sans-serif'
const tracking = '-0.01em'

export const sectionTitle = style({
  margin: 0,
  fontFamily: pretendard,
  fontSize: '20px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray900,
})

export const fieldLabel = style({
  selectors: {
    '&&': {
      fontFamily: pretendard,
      fontSize: '14px',
      fontWeight: 500,
      lineHeight: 1.4,
      letterSpacing: tracking,
    },
  },
})

export const bodyType = style({
  selectors: {
    '&&': {
      fontFamily: pretendard,
      fontSize: '14px',
      fontWeight: 500,
      lineHeight: 1.4,
      letterSpacing: tracking,
    },
  },
})

export const captionType = style({
  selectors: {
    '&&': {
      fontFamily: pretendard,
      fontSize: '12px',
      fontWeight: 500,
      lineHeight: 1.4,
      letterSpacing: tracking,
    },
  },
})

export const searchInput = style({
  selectors: {
    '&&': {
      fontFamily: pretendard,
      fontSize: '14px',
      fontWeight: 500,
      lineHeight: 1.4,
      letterSpacing: tracking,
      color: colors.gray900,
    },
    '&&::placeholder': {
      color: colors.gray300,
      fontWeight: 500,
    },
  },
  '@media': {
    [media.phone]: {
      selectors: {
        '&&': {
          fontSize: '16px',
          scrollMarginTop: '16px',
          scrollMarginBottom: '35vh',
        },
      },
    },
  },
})

export const reserveButton = style({
  selectors: {
    '&&': {
      height: '46px',
      padding: '0 20px',
      borderRadius: '8px',
      boxSizing: 'border-box',
      fontFamily: pretendard,
      fontSize: '16px',
      fontWeight: 700,
      lineHeight: 1.4,
      letterSpacing: tracking,
      backgroundColor: colors.white,
      color: colors.gray700,
      outline: `1px solid ${colors.gray100}`,
    },
    '&&:hover:not(:disabled)': {
      backgroundColor: colors.gray50,
    },
    '&&:active:not(:disabled)': {
      backgroundColor: colors.gray100,
    },
    '&&:disabled': {
      backgroundColor: colors.gray75,
      color: colors.gray300,
      outlineColor: 'transparent',
      cursor: 'not-allowed',
    },
  },
})

export const sendButton = style({
  selectors: {
    '&&': {
      height: '46px',
      padding: '0 30px',
      borderRadius: '8px',
      boxSizing: 'border-box',
      fontFamily: pretendard,
      fontSize: '16px',
      fontWeight: 700,
      lineHeight: 1.4,
      letterSpacing: tracking,
      backgroundColor: colors.primary500,
      color: colors.white,
    },
    '&&:hover:not(:disabled)': {
      backgroundColor: colors.primary600,
    },
    '&&:active:not(:disabled)': {
      backgroundColor: colors.primary800,
    },
    '&&:disabled': {
      backgroundColor: colors.gray75,
      color: colors.gray300,
    },
  },
})

export const previewTitleType = style({
  selectors: {
    '&&': {
      fontFamily: pretendard,
      fontSize: '20px',
      fontWeight: 600,
      lineHeight: 1.4,
      letterSpacing: tracking,
      color: colors.gray900,
    },
  },
})

export const previewSubtitleType = style({
  selectors: {
    '&&': {
      fontFamily: pretendard,
      fontSize: '14px',
      fontWeight: 500,
      lineHeight: 1.4,
      letterSpacing: tracking,
      color: colors.gray700,
    },
  },
})

export const previewSenderType = style({
  selectors: {
    '&&': {
      fontFamily: pretendard,
      fontSize: '14px',
      fontWeight: 500,
      lineHeight: 1.4,
      letterSpacing: tracking,
      color: colors.gray600,
    },
  },
})

export const previewArriveType = style({
  selectors: {
    '&&': {
      fontFamily: pretendard,
      fontSize: '14px',
      fontWeight: 400,
      lineHeight: 1.4,
      color: colors.gray900,
    },
  },
})

export const previewMessageType = style({
  selectors: {
    '&&': {
      fontFamily: pretendard,
      fontSize: '14px',
      fontWeight: 500,
      lineHeight: 1.5,
      color: colors.gray900,
    },
  },
})

export const previewFilledType = style({
  selectors: {
    '&&': {
      fontWeight: 700,
      color: colors.primary500,
    },
  },
})

export const previewClockType = style({
  selectors: {
    '&&': {
      fontFamily: pretendard,
      fontSize: '12px',
      fontWeight: 500,
      lineHeight: 1.4,
      letterSpacing: tracking,
      color: colors.gray600,
    },
  },
})

export const panel = style({
  backgroundColor: colors.gray50,
  borderRadius: '16px',
  padding: '32px',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  fontFamily: pretendard,
  '@media': {
    [media.phone]: {
      padding: '16px',
    },
  },
})

export const sectionHeader = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  '@media': {
    [media.phone]: {
      flexWrap: 'wrap',
    },
  },
})

export const sectionBlock = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

export const typeGrid = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '8px',
  '@media': {
    [media.phone]: {
      gridTemplateColumns: '1fr',
    },
  },
})

export const typeCard = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '4px',
  padding: '14px 16px',
  borderRadius: '8px',
  backgroundColor: colors.white,
  border: `1.5px solid ${colors.gray100}`,
  cursor: 'pointer',
  textAlign: 'left',
  boxSizing: 'border-box',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
})

export const typeCardActive = style({
  backgroundColor: colors.primary50,
  borderColor: colors.primary500,
  selectors: {
    '&:hover': {
      backgroundColor: colors.primary50,
    },
  },
})

export const typeCardTitle = style({
  fontFamily: pretendard,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray900,
})

export const typeCardTitleActive = style({
  color: colors.primary500,
})

export const typeCardHint = style({
  fontFamily: pretendard,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray500,
  wordBreak: 'keep-all',
})

export const filterRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
})

export const filterChip = style({
  fontFamily: pretendard,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: tracking,
  border: `1.5px solid ${colors.gray100}`,
  borderRadius: '999px',
  padding: '6px 12px',
  boxSizing: 'border-box',
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
  cursor: 'pointer',
  transition: 'background-color 180ms ease, border-color 180ms ease, color 180ms ease',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
})

export const filterChipActive = style({
  backgroundColor: colors.primary50,
  color: colors.primary500,
  borderColor: colors.primary500,
  selectors: {
    '&:hover': {
      backgroundColor: colors.primary50,
    },
    '&:active': {
      backgroundColor: colors.primary100,
    },
  },
})

export const filterChipInactive = style({
  backgroundColor: colors.white,
  color: colors.gray700,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
    '&:active': {
      backgroundColor: colors.gray100,
    },
  },
})

export const filterChipCount = style({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray500,
  selectors: {
    [`${filterChipActive} &`]: {
      color: colors.primary500,
    },
  },
})

export const toolbar = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px',
  flexWrap: 'wrap',
})

export const toolbarActions = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  flexWrap: 'wrap',
})

export const textAction = style({
  border: 'none',
  backgroundColor: 'transparent',
  padding: 0,
  cursor: 'pointer',
  fontFamily: pretendard,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.primary500,
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      minHeight: '44px',
    },
  },
  selectors: {
    '&:disabled': {
      color: colors.gray300,
      cursor: 'not-allowed',
    },
  },
})

export const textActionMuted = style({
  border: 'none',
  backgroundColor: 'transparent',
  padding: 0,
  cursor: 'pointer',
  fontFamily: pretendard,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray700,
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      minHeight: '44px',
    },
  },
})

export const studentList = style({
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: colors.white,
  borderRadius: '12px',
  maxHeight: '240px',
  overflowX: 'hidden',
  overflowY: 'auto',
})

export const studentRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  width: '100%',
  flexShrink: 0,
  height: '48px',
  padding: '0 16px',
  border: 'none',
  borderBottom: `1px solid ${colors.gray100}`,
  backgroundColor: colors.white,
  textAlign: 'left',
  cursor: 'pointer',
  boxSizing: 'border-box',
  fontFamily: pretendard,
  selectors: {
    '&:last-child': {
      borderBottom: 'none',
    },
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
})

export const studentRowSelected = style({
  backgroundColor: colors.primary50,
  outline: `1.5px solid ${colors.primary500}`,
  outlineOffset: '-1.5px',
  selectors: {
    '&:hover': {
      backgroundColor: colors.primary50,
    },
  },
})

export const studentRowDisabled = style({
  cursor: 'not-allowed',
  selectors: {
    '&:hover': {
      backgroundColor: colors.white,
    },
  },
})

export const studentName = style({
  flex: 1,
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontFamily: pretendard,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray900,
})

export const studentNameMuted = style({
  color: colors.gray500,
})

export const checkBox = style({
  width: '16px',
  height: '16px',
  flexShrink: 0,
  borderRadius: '4px',
  boxSizing: 'border-box',
  border: `1.5px solid ${colors.gray200}`,
  backgroundColor: colors.white,
})

export const checkBoxOn = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '16px',
  height: '16px',
  flexShrink: 0,
  color: colors.primary500,
})

export const studentMetaGroup = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: '8px',
  flexShrink: 0,
  maxWidth: '52%',
  minWidth: 0,
})

export const studentMeta = style({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontFamily: pretendard,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray500,
  textAlign: 'right',
})

export const emptyList = style({
  margin: 'auto',
  padding: '32px 16px',
  textAlign: 'center',
})

export const channelBlock = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
})

export const channelRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '10px',
})

export const channelHint = style({
  margin: 0,
  fontFamily: pretendard,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray500,
})

export const channelCheck = style({
  flex: '1 1 0',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: 0,
  height: '46px',
  padding: '8px 12px',
  borderRadius: '6px',
  boxSizing: 'border-box',
  backgroundColor: colors.white,
  border: `1.5px solid ${colors.gray100}`,
  cursor: 'pointer',
  fontFamily: pretendard,
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray700,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
    '&:active': {
      backgroundColor: colors.gray100,
    },
  },
})

export const channelCheckActive = style({
  borderColor: colors.primary500,
  backgroundColor: colors.primary50,
  color: colors.primary500,
  selectors: {
    '&&:hover': {
      backgroundColor: colors.primary50,
    },
    '&&:active': {
      backgroundColor: colors.primary100,
    },
  },
})

export const bodyField = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

export const bodyBox = style({
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: colors.white,
  border: `1px solid ${colors.gray100}`,
  borderRadius: '8px',
  overflow: 'hidden',
  selectors: {
    '&:focus-within': {
      borderColor: colors.primary500,
    },
  },
})

export const bodyTextarea = style({
  minHeight: '88px',
  resize: 'none',
  selectors: {
    '&&': {
      border: 'none',
      borderRadius: 0,
      backgroundColor: 'transparent',
      fontFamily: pretendard,
      fontSize: '14px',
      fontWeight: 500,
      lineHeight: 1.4,
      letterSpacing: tracking,
      color: colors.gray900,
    },
    '&&:focus': {
      borderColor: 'transparent',
    },
  },
  '@media': {
    [media.phone]: {
      selectors: {
        '&&': {
          fontSize: '16px',
          scrollMarginTop: '16px',
          scrollMarginBottom: '35vh',
        },
      },
    },
  },
})

export const bodyCount = style({
  margin: 0,
  padding: '0 16px 12px',
  textAlign: 'right',
  fontFamily: pretendard,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray500,
})

export const bodyCountOver = style([
  bodyCount,
  {
    color: colors.error500,
  },
])

export const studentMetaOver = style({
  flexShrink: 0,
  fontFamily: pretendard,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.error500,
  whiteSpace: 'nowrap',
})

export const studentMetaMissing = style([
  studentMetaOver,
  {
    color: colors.error500,
  },
])

export const lengthBody = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  marginTop: '44px',
  marginBottom: '36px',
  gap: '4px',
})

export const lengthTitle = style({
  marginBottom: '8px',
})

export const summaryBar = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  flexWrap: 'wrap',
  marginTop: '8px',
})

export const suggestionWrap = style({
  position: 'relative',
})

export const summaryActions = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  marginLeft: 'auto',
})

export const previewFooter = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  gap: '12px',
  marginTop: '16px',
})

export const sendBlockReason = style({
  margin: 0,
  textAlign: 'right',
  fontFamily: pretendard,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.error500,
  wordBreak: 'keep-all',
})

export const previewTitleRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  flexWrap: 'wrap',
})

export const previewCount = style({
  margin: 0,
  flexShrink: 0,
  fontFamily: pretendard,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray500,
  whiteSpace: 'nowrap',
})

export const previewCountOver = style([
  previewCount,
  {
    color: colors.error500,
  },
])

export const schedulePick = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: '8px',
  flexWrap: 'wrap',
})

export const scheduleList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  width: '100%',
  margin: 0,
  padding: 0,
  listStyle: 'none',
})

export const scheduleItem = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  padding: '8px 12px',
  borderRadius: '8px',
  backgroundColor: colors.gray50,
  color: colors.gray700,
  fontFamily: pretendard,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: tracking,
})

export const sendingOverlay = style({
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.28)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: zIndex.modal,
  padding: '24px',
})

export const sendingModal = style({
  minWidth: '280px',
  maxWidth: '420px',
  backgroundColor: colors.white,
  borderRadius: '14px',
  border: `1px solid ${colors.gray100}`,
  boxShadow: '0 16px 40px rgba(15, 23, 42, 0.2)',
  padding: '24px 20px',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  textAlign: 'center',
})

export const loadingDots = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '6px',
  marginTop: '2px',
})

export const loadingDot = style({
  width: '8px',
  height: '8px',
  borderRadius: '50%',
  backgroundColor: colors.primary500,
  animation: `${bounceDot} 1.2s infinite ease-in-out`,
})

export const loadingDotDelay1 = style({
  animationDelay: '0.15s',
})

export const loadingDotDelay2 = style({
  animationDelay: '0.3s',
})

export const countBadge = style({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '4px 10px',
  borderRadius: '999px',
  backgroundColor: colors.primary100,
  color: colors.primary500,
  fontFamily: pretendard,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: tracking,
  whiteSpace: 'nowrap',
})
