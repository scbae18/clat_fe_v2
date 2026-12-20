import { globalStyle, style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'

export const pageStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '60px',
  '@media': {
    [media.phone]: {
      wordBreak: 'keep-all',
      overflowWrap: 'break-word',
    },
  },
})

export const headerRowStyle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  flexWrap: 'wrap',
  // 본문 padding 48px 기준, 사이드바 접기 버튼(top 48px, 32px) 세로 중앙과 맞춘다.
  marginTop: '-3.5px',
  '@media': {
    [media.phone]: {
      marginTop: 0,
    },
  },
})

export const titleGroupStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  minWidth: 0,
})

export const headerActionsStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '17px',
  marginLeft: 'auto',
  '@media': {
    [media.phone]: {
      flexWrap: 'wrap',
      justifyContent: 'flex-end',
    },
  },
})

const headerButtonBase = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxSizing: 'border-box',
  height: '40px',
  padding: 0,
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: fontStyles.titleSm.fontSize,
  fontWeight: fontStyles.titleSm.fontWeight,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  whiteSpace: 'nowrap',
  flexShrink: 0,
  '@media': {
    [media.phone]: {
      height: '44px',
      minHeight: '44px',
    },
  },
} as const

export const editButtonStyle = style({
  ...headerButtonBase,
  width: '73px',
  height: '36px',
  gap: '4px',
  backgroundColor: colors.primary50,
  color: colors.primary500,
  selectors: {
    '&:hover': { backgroundColor: colors.primary200 },
    '&:active': { backgroundColor: colors.primary300 },
  },
})

export const cancelButtonStyle = style({
  ...headerButtonBase,
  width: '90px',
  height: '35px',
  backgroundColor: colors.gray50,
  color: colors.gray700,
  selectors: {
    '&:hover:not(:disabled)': { backgroundColor: colors.gray100 },
    '&:active:not(:disabled)': { backgroundColor: colors.gray200 },
    '&:disabled': { cursor: 'not-allowed', color: colors.gray300 },
  },
})

export const saveButtonStyle = style({
  ...headerButtonBase,
  width: '90px',
  height: '35px',
  backgroundColor: colors.primary500,
  color: colors.white,
  selectors: {
    '&:hover:not(:disabled)': { backgroundColor: colors.primary600 },
    '&:active:not(:disabled)': { backgroundColor: colors.primary800 },
    '&:disabled': { cursor: 'not-allowed', backgroundColor: colors.gray300 },
  },
})

export const sectionStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
})

globalStyle(`${headerRowStyle} + ${sectionStyle}`, {
  // 반 정보 제목 상단을 사이드바 홈 버튼 상단(136px)에 맞춘다.
  marginTop: '-7.7px',
  '@media': {
    [media.phone]: {
      marginTop: 0,
    },
  },
})

export const sectionHeaderStyle = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '12px',
  flexWrap: 'wrap',
})

export const rosterActionsStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '24px',
})

const textActionBase = {
  background: 'none',
  border: 'none',
  padding: 0,
  cursor: 'pointer',
  fontSize: fontStyles.titleSm.fontSize,
  fontWeight: fontStyles.titleSm.fontWeight,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      minHeight: '44px',
    },
  },
} as const

export const selectAllButtonStyle = style({
  ...textActionBase,
  color: colors.gray700,
  selectors: {
    '&:disabled': {
      color: colors.gray300,
      cursor: 'not-allowed',
    },
  },
})

export const deleteStudentsButtonStyle = style({
  ...textActionBase,
  color: colors.error500,
  selectors: {
    '&:disabled': {
      color: colors.gray300,
      cursor: 'not-allowed',
    },
  },
})

export const enrollButtonStyle = style({
  ...textActionBase,
  color: colors.primary500,
})
