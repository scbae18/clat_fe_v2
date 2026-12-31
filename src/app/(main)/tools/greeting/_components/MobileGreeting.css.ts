import { globalStyle, style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { mobileButtonReset, mobileCenter, mobileColors, mobileFocus, mobileType } from '@/styles/tokens/mobile'
import * as phrase from '@/app/(main)/alimtalk/_components/VariablePhraseField/VariablePhraseField.css'

export const field = style({})
globalStyle(`${field} ${phrase.field}`, {
  minHeight: '98px',
  padding: '16px',
  borderColor: mobileColors.border,
  fontSize: '14px',
  lineHeight: '32px',
  letterSpacing: '-0.04em',
  scrollMarginTop: '80px',
})
globalStyle(`${field} ${phrase.field}:focus`, { outline: 'none', borderColor: colors.primary500 })
globalStyle(`${field} ${phrase.placeholder}`, {
  ...mobileType.bodyM,
  top: '17px',
  left: '17px',
  right: '17px',
  lineHeight: '32px',
  color: mobileColors.placeholder,
})
globalStyle(`${field} ${phrase.chip}`, {
  ...mobileType.caption,
  height: '24px',
  margin: '0 2px',
  padding: '0 8px',
  borderRadius: '4px',
  backgroundColor: colors.primary50,
  color: colors.primary500,
  verticalAlign: 'middle',
  lineHeight: '24px',
})

export const insert = style([
  mobileButtonReset,
  mobileFocus,
  {
    ...mobileCenter,
    ...mobileType.bodyMStrong,
    gap: '4px',
    height: '32px',
    padding: '0 12px',
    borderRadius: '24px',
    backgroundColor: colors.primary50,
    color: colors.primary500,
    whiteSpace: 'nowrap',
  },
])
