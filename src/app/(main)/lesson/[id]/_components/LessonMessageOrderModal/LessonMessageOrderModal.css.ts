import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'

export const headerStyle = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '2px',
  marginBottom: '12px',
})

export const titleStyle = style({
  selectors: {
    '&&': {
      lineHeight: '130%',
      letterSpacing: '-0.01em',
    },
  },
})

export const footerStyle = style({
  display: 'flex',
  gap: '8px',
  marginTop: '24px',
})

export const saveButtonStyle = style({
  selectors: {
    '&&': {
      color: colors.white,
    },
    '&&:disabled': {
      color: colors.gray300,
    },
  },
})
