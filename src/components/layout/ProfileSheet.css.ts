import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { truncateRules } from '@/styles/tokens/textOverflow'
import { mobileButtonReset, mobileColors, mobileType } from '@/styles/tokens/mobile'

export const profile = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '8px 0 16px',
  borderBottom: `1px solid ${mobileColors.divider}`,
  flexShrink: 0,
})

export const avatar = style({
  ...mobileType.bodyLStrong,
  width: '48px',
  height: '48px',
  flexShrink: 0,
  borderRadius: '999px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: colors.primary100,
  color: colors.primary500,
})

export const profileText = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  minWidth: 0,
})

export const name = style({
  ...mobileType.bodyLStrong,
  ...truncateRules,
  color: mobileColors.title,
})

export const profileSub = style({
  ...mobileType.bodyM,
  color: mobileColors.sub,
})

export const menu = style({
  display: 'flex',
  flexDirection: 'column',
})

export const item = style([
  mobileButtonReset,
  {
    ...mobileType.bodyL,
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    width: '100%',
    padding: '12px 0',
    color: mobileColors.body,
    selectors: {
      '&:active': { opacity: 0.7 },
    },
  },
])

export const itemLabel = style({
  flex: 1,
  minWidth: 0,
})

export const logout = style({
  color: mobileColors.sub,
})

export const billingRow = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  padding: '12px 16px',
  borderRadius: '12px',
  backgroundColor: colors.primary50,
  flexShrink: 0,
})

export const billingPlan = style({
  ...mobileType.bodyMStrong,
  color: colors.primary500,
})

export const billingLine = style({
  ...mobileType.bodyM,
  color: mobileColors.body,
})
