import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'

export const copyStyle = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '10px',
  width: '100%',
  textAlign: 'center',
})

export const titleStyle = style({
  margin: 0,
  width: '100%',
  fontSize: '20px',
  fontWeight: 600,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const bodyStyle = style({
  margin: 0,
  width: '100%',
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const actionsStyle = style({
  display: 'flex',
  gap: '8px',
  width: '100%',
})

export const actionButtonStyle = style({
  flex: '1 1 0',
  minWidth: 0,
  height: '46px',
  padding: '0 20px',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '16px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  whiteSpace: 'nowrap',
  selectors: {
    '&:disabled': {
      cursor: 'not-allowed',
    },
  },
})

export const leaveButtonStyle = style({
  backgroundColor: colors.gray50,
  color: colors.gray700,
  selectors: {
    '&:hover:not(:disabled)': { backgroundColor: colors.gray100 },
    '&:active:not(:disabled)': { backgroundColor: colors.gray200 },
  },
})

export const saveButtonStyle = style({
  backgroundColor: colors.primary500,
  color: colors.white,
  selectors: {
    '&:hover:not(:disabled)': { backgroundColor: colors.primary600 },
    '&:active:not(:disabled)': { backgroundColor: colors.primary800 },
    '&:disabled': { backgroundColor: colors.gray300, color: colors.gray100 },
  },
})
