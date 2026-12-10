import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'

export const formBody = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  padding: '20px',
})

export const check = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  ...fontStyles.bodyMd,
  color: colors.gray700,
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
})

export const actions = style({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '8px',
})

export const item = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  padding: '16px 20px',
  borderBottom: `1px solid ${colors.gray100}`,
  selectors: {
    '&:last-child': {
      borderBottom: 'none',
    },
  },
})

export const itemCopy = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  minWidth: 0,
})

export const feedbackBody = style({
  whiteSpace: 'pre-wrap',
  ...fontStyles.bodyMd,
  color: colors.gray900,
})
