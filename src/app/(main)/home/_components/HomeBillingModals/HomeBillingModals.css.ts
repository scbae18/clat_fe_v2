import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'

export const body = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
})

export const text = style({
  ...fontStyles.bodyMd,
  color: colors.gray800,
  margin: 0,
  lineHeight: 1.5,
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
