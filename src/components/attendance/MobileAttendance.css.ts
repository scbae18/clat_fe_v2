import { style, type StyleRule } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { zIndex } from '@/styles/tokens/zIndex'
import { truncateRules } from '@/styles/tokens/textOverflow'
import {
  mobileButtonReset,
  mobileCenter as center,
  mobileColors,
  mobileColumn as column,
  mobileFocus,
  mobileRow as row,
  mobileShadow,
  mobileType,
} from '@/styles/tokens/mobile'

const btn: StyleRule[] = [mobileButtonReset, mobileFocus]
const card: StyleRule = {
  ...column,
  flexShrink: 0,
  borderRadius: '8px',
  backgroundColor: colors.white,
  boxShadow: mobileShadow.news,
}

export const pillSlot = style({
  ...center,
  position: 'fixed',
  top: 'calc(60px + env(safe-area-inset-top, 0px))',
  left: '20px',
  right: '20px',
  zIndex: zIndex.floatingBar,
  pointerEvents: 'none',
})
export const pill = style([
  ...btn,
  {
    ...center,
    ...mobileType.bodyLStrong,
    gap: '8px',
    maxWidth: '100%',
    padding: '4px 16px',
    borderRadius: '999px',
    backgroundColor: colors.primary500,
    color: colors.white,
    boxShadow: mobileShadow.pill,
    pointerEvents: 'auto',
  },
])
export const pillText = style({ ...truncateRules })
export const pillTime = style({ ...mobileType.bodyL, flexShrink: 0, color: colors.gray200, fontVariantNumeric: 'tabular-nums' })

export const timeGroup = style({ ...column, gap: '12px', flexShrink: 0 })
export const timeChips = style({ ...row, flexWrap: 'wrap', gap: '8px 6px' })
export const note = style({ ...mobileType.caption, margin: 0, color: colors.gray300, whiteSpace: 'pre-line' })
export const notify = style([...btn, { ...row, ...mobileType.bodyM, gap: '8px', flexShrink: 0, color: mobileColors.body }])

export const summary = style({ ...card, gap: '16px', padding: '16px' })
export const codeRow = style({ ...row, justifyContent: 'space-between', gap: '8px' })
export const codeBlock = style({
  ...column,
  ...mobileType.caption,
  gap: '4px',
  color: mobileColors.sub,
  selectors: { '&:last-child': { alignItems: 'flex-end', marginLeft: 'auto' } },
})
export const big = style({
  ...mobileType.numberL,
  color: mobileColors.title,
  fontVariantNumeric: 'tabular-nums',
  selectors: {
    '&[data-tone="brand"]': { color: colors.primary500 },
    '&[data-tone="success"]': { color: colors.success500 },
    '&[data-tone="warning"]': { color: colors.warning500 },
    '&[data-tone="error"]': { color: colors.error500 },
    '&[data-tone="muted"]': { color: mobileColors.sub },
  },
})
export const counts = style({ display: 'flex', gap: '8px', flexShrink: 0 })
export const count = style([
  ...btn,
  {
    ...column,
    ...mobileType.caption,
    flex: '1 0 0',
    alignItems: 'center',
    gap: '4px',
    padding: '12px 8px',
    borderRadius: '12px',
    backgroundColor: colors.gray50,
    color: mobileColors.sub,
    selectors: { '&[aria-pressed="true"]': { boxShadow: `inset 0 0 0 1.5px ${colors.primary500}` } },
  },
])
export const students = style({ ...column, gap: '12px', flexShrink: 0 })
export const studentsHead = style({ ...row, justifyContent: 'space-between', padding: '0 4px' })
export const studentsTitle = style({ ...mobileType.tab, margin: 0, color: mobileColors.title })
export const list = style({ ...card, margin: 0, padding: '4px 0', listStyle: 'none' })
export const studentRow = style({
  ...row,
  position: 'relative',
  flexWrap: 'wrap',
  gap: '8px',
  padding: '16px',
  selectors: {
    '& + &::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: '16px',
      right: '16px',
      height: '1px',
      backgroundColor: mobileColors.divider,
    },
  },
})
export const studentCopy = style({ ...row, flexWrap: 'wrap', flex: '1 0 96px', gap: '0 8px' })
export const studentName = style({ ...mobileType.bodyL, ...truncateRules, color: mobileColors.title })
export const studentTime = style({ ...mobileType.bodyM, color: mobileColors.sub })
export const studentChips = style({ ...row, gap: '6px', marginLeft: 'auto' })
