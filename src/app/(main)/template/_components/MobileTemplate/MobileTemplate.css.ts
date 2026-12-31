import { globalStyle, style, type StyleRule } from '@vanilla-extract/css'
import { buttonStateOverlay, colors } from '@/styles/tokens/colors'
import { truncateRules } from '@/styles/tokens/textOverflow'
import {
  mobileButtonReset,
  mobileCenter as center,
  mobileColors,
  mobileColumn as column,
  mobileFocus,
  mobileHitArea,
  mobileRow as row,
  mobileShadow,
  mobileType,
} from '@/styles/tokens/mobile'
import { item } from '@/app/(main)/tools/_components/MobileTools/MobileTools.css'

const btn: StyleRule[] = [mobileButtonReset, mobileFocus]

export const list = style({ ...column, gap: '24px', padding: '0 20px' })
export const card = style({
  ...column,
  position: 'relative',
  gap: '16px',
  padding: '24px',
  borderRadius: '8px',
  backgroundColor: colors.white,
  boxShadow: mobileShadow.card,
})
export const cardTop = style({ ...row, gap: '8px' })
export const cardName = style([
  ...btn,
  {
    ...mobileType.titleCard,
    ...truncateRules,
    flex: 1,
    color: mobileColors.title,
    '::after': { content: '""', position: 'absolute', inset: 0, borderRadius: '8px' },
  },
])
export const more = style([
  ...btn,
  mobileHitArea('-6px'),
  { ...center, zIndex: 1, width: '32px', height: '32px', flexShrink: 0, borderRadius: '8px' },
])
export const cardBody = style({ ...column, gap: '8px' })
export const usage = style({ ...row, ...mobileType.bodyM, gap: '4px', margin: 0, color: mobileColors.body })
export const usageCount = style({ fontWeight: 700, color: colors.primary500 })
export const classes = style({
  ...row,
  ...mobileType.captionStrong,
  flexWrap: 'wrap',
  gap: '4px 8px',
  margin: 0,
  padding: 0,
  listStyle: 'none',
  color: mobileColors.sub,
})
export const addCard = style([
  ...btn,
  {
    ...center,
    ...mobileType.bodyL,
    flexDirection: 'column',
    gap: '16px',
    height: '140px',
    borderRadius: '8px',
    backgroundColor: colors.gray50,
    boxShadow: mobileShadow.card,
    color: mobileColors.disabled,
    selectors: { '&:active': { backgroundImage: buttonStateOverlay.gray12 } },
  },
])

/* 편집 */
export const required = style({ color: colors.error500 })
export const invalid = style({ selectors: { '&&': { borderColor: colors.error500 } } })
export const rows = style({ ...column, gap: '8px' })
export const addRow = style({ ...row, gap: '8px' })
export const order = style({ selectors: { [`&&${item}`]: { flexDirection: 'column', alignItems: 'stretch' } } })
export const orderTop = style({ ...row, gap: '8px' })
export const orderName = style({
  ...mobileType.bodyMStrong,
  flex: 1,
  minWidth: 0,
  color: mobileColors.title,
  selectors: { '&[data-off="true"]': { color: mobileColors.disabled } },
})
export const audience = style({ ...row, flexWrap: 'wrap', gap: '8px' })
globalStyle(`${audience} > button`, { height: '28px' })
export const locked = style({ selectors: { '&&': { opacity: 0.5 } } })

/* 미리보기 */
export const switcher = style({ ...row, gap: '8px', padding: '0 20px' })
globalStyle(`${switcher} > button`, { flex: '1 0 0' })
export const lesson = style({ ...column, gap: '24px', padding: '0 20px' })
export const placeholder = style({ color: mobileColors.placeholder })
export const lines = style({ ...column })
