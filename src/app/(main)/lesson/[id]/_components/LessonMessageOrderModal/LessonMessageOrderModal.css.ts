import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'

export const headerStyle = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '2px',
  marginBottom: '12px',
})

export const footerStyle = style({
  display: 'flex',
  gap: '8px',
  marginTop: '24px',
})

export const cancelButtonStyle = style({
  selectors: {
    '&&': {
      backgroundColor: colors.gray50,
      color: colors.gray700,
      fontSize: '16px',
      fontWeight: '700',
      padding: '12px 20px',
    },
  },
})

export const saveButtonStyle = style({
  selectors: {
    '&&': {
      fontSize: '16px',
      fontWeight: '700',
      padding: '12px 20px',
      color: colors.white,
    },
  },
})
