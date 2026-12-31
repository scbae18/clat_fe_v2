import { globalStyle, style, type StyleRule } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { truncateRules } from '@/styles/tokens/textOverflow'
import {
  mobileButtonReset,
  mobileCenter as center,
  mobileColors,
  mobileColumn as column,
  mobileFocus,
  mobileRow as row,
  mobileType,
} from '@/styles/tokens/mobile'

const btn: StyleRule[] = [mobileButtonReset, mobileFocus]

export const field = style({ ...column, gap: '8px', flexShrink: 0 })
export const pair = style({ ...column, gap: '12px', flexShrink: 0 })
export const label = style({ ...row, ...mobileType.bodyMStrong, gap: '4px', margin: 0, color: mobileColors.body })
export const required = style({ color: colors.error500 })

export const input = style({
  ...mobileType.bodyM,
  width: '100%',
  minWidth: 0,
  height: '44px',
  flexShrink: 0,
  padding: '0 16px',
  borderRadius: '8px',
  border: `1px solid ${mobileColors.border}`,
  outline: 'none',
  backgroundColor: colors.white,
  color: mobileColors.title,
  fontFamily: 'inherit',
  '::placeholder': { color: mobileColors.placeholder },
  selectors: {
    '&[data-warn="true"]': { borderColor: colors.warning500 },
    '&:focus': { borderColor: colors.primary500 },
  },
})

export const hint = style({
  ...mobileType.caption,
  margin: 0,
  color: mobileColors.sub,
  whiteSpace: 'pre-line',
  selectors: { '&[data-warn="true"]': { color: colors.warning500 } },
})
export const start = style({ alignSelf: 'flex-start' })

export const chips = style({ ...row, flexWrap: 'wrap', gap: '8px' })
export const days = style({ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: '6px' })
export const chip = style([
  ...btn,
  {
    ...center,
    ...mobileType.bodyM,
    minHeight: '36px',
    maxWidth: '100%',
    padding: '7px 16px',
    borderRadius: '8px',
    border: `1px solid ${mobileColors.border}`,
    backgroundColor: colors.white,
    color: mobileColors.body,
    textAlign: 'center',
    selectors: {
      '&[aria-pressed="true"]': {
        fontWeight: 700,
        padding: '6.5px 15.5px',
        border: `1.5px solid ${colors.primary500}`,
        backgroundColor: colors.primary50,
        color: colors.primary500,
      },
      [`${days} > &`]: { paddingLeft: 0, paddingRight: 0 },
    },
  },
])

export const selectButton = style([
  ...btn,
  mobileFocus,
  {
    ...row,
    ...mobileType.bodyM,
    justifyContent: 'space-between',
    gap: '8px',
    width: '100%',
    height: '44px',
    padding: '0 16px',
    borderRadius: '8px',
    border: `1px solid ${mobileColors.border}`,
    backgroundColor: colors.white,
    color: mobileColors.title,
    selectors: {
      '&[data-empty="true"]': { color: mobileColors.placeholder },
      '&:focus-visible': { borderColor: colors.primary500 },
    },
  },
])
export const selectValue = style({ ...truncateRules, flex: 1, textAlign: 'left' })

export const pickList = style({
  ...column,
  gap: '4px',
  flexShrink: 0,
  selectors: { '&[data-scroll="true"]': { maxHeight: '240px', overflowY: 'auto', overscrollBehavior: 'contain' } },
})
globalStyle(`${pickList} > button`, { padding: '12px', borderRadius: '8px' })
