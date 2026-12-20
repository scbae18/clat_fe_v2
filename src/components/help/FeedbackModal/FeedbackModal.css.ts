import { globalStyle, style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'

export const form = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
})

export const formHead = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
})

export const formTitle = style({
  margin: 0,
  fontSize: '24px',
  fontWeight: 600,
  lineHeight: 1.3,
  letterSpacing: '-0.24px',
  color: colors.gray900,
})

export const closeButton = style({
  display: 'inline-flex',
  flexShrink: 0,
  padding: 0,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  borderRadius: '8px',
  ':hover': {
    backgroundColor: colors.gray50,
  },
  ':active': {
    backgroundColor: colors.gray100,
  },
  ':focus-visible': {
    outline: `2px solid ${colors.primary500}`,
    outlineOffset: '2px',
  },
})

export const formHint = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray500,
})

export const field = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
})

export const fieldLabel = style({
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.16px',
  color: colors.gray900,
})

globalStyle(`${field} textarea`, {
  boxSizing: 'border-box',
  height: '140px',
  minHeight: '140px',
  padding: '12px 14px',
  border: `1px solid ${colors.gray80}`,
  borderRadius: '8px',
  backgroundColor: colors.white,
  resize: 'none',
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray900,
})

globalStyle(`${field} textarea::placeholder`, {
  color: colors.gray500,
})

export const actions = style({
  display: 'flex',
  gap: '8px',
  width: '100%',
})

export const actionButton = style({
  flex: '1 1 0',
  minWidth: 0,
})

globalStyle(`${actions} button:disabled`, {
  opacity: 0.5,
  backgroundColor: colors.gray50,
  color: colors.gray700,
})
