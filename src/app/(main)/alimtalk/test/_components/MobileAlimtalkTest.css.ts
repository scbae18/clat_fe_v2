import { globalStyle, style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import {
  mobileButtonReset,
  mobileColors,
  mobileColumn as column,
  mobileFocus,
  mobileRow as row,
  mobileType,
} from '@/styles/tokens/mobile'
import { input } from '@/app/(main)/tools/_components/MobileTools/MobileTools.css'

export const info = style({ ...column, gap: '4px', paddingBottom: '8px' })
export const phone = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.body })
export const remain = style({ ...row, ...mobileType.caption, gap: '4px', margin: 0, color: mobileColors.sub })
globalStyle(`${remain} > strong`, { fontWeight: 700, color: colors.primary500 })

export const kind = style([
  mobileButtonReset,
  mobileFocus,
  {
    ...row,
    ...mobileType.bodyM,
    justifyContent: 'space-between',
    gap: '8px',
    height: '44px',
    padding: '0 16px',
    borderRadius: '8px',
    backgroundColor: colors.gray50,
    color: mobileColors.body,
    selectors: {
      '&[aria-pressed="true"]': {
        fontWeight: 700,
        padding: '0 14.5px',
        border: `1.5px solid ${colors.primary500}`,
        backgroundColor: colors.primary50,
        color: colors.primary500,
      },
    },
  },
])

export const table = style({ ...column, overflow: 'hidden', borderRadius: '8px', border: `1px solid ${mobileColors.divider}` })
export const cell = style({
  ...column,
  gap: '8px',
  padding: '12px',
  selectors: { '& + &': { borderTop: `1px solid ${mobileColors.border}` } },
})
export const cellRow = style({ ...row, ...mobileType.bodyM, flexWrap: 'wrap', gap: '4px', color: mobileColors.sub })
export const score = style({ selectors: { [`&&${input}`]: { width: '72px', height: '32px' } } })
export const max = style({
  selectors: {
    [`&&${input}`]: {
      ...mobileType.caption,
      width: '48px',
      height: '24px',
      padding: '0 6px',
      borderRadius: '6px',
      borderColor: mobileColors.divider,
      color: mobileColors.sub,
      textAlign: 'center',
    },
    [`&&${input}:focus`]: { borderColor: colors.primary500 },
  },
})
export const code = style({ ...mobileType.numberL, margin: 0, fontWeight: 700, letterSpacing: '0.2em', color: colors.primary500 })
