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

export const screen = style({})
globalStyle(`${screen} > header[data-back="true"]`, { gap: '8px', paddingLeft: '20px', paddingRight: '20px' })
globalStyle(`${screen} > header > button:first-child`, { position: 'relative', width: '24px', height: '24px' })
globalStyle(`${screen} > header > button:first-child::after`, { content: '""', position: 'absolute', inset: '-10px -4px -10px -12px' })
globalStyle(`${screen} > header > button[aria-label="프로필 메뉴"]`, { backgroundColor: colors.primary100 })

export const body = style({ ...column, gap: '24px', padding: '8px 20px 72px' })
export const heading = style({ ...mobileType.titleSub, margin: 0, color: mobileColors.title })

export const tabs = style({ display: 'flex', gap: '24px', borderBottom: `1px solid ${mobileColors.divider}` })
export const tab = style([
  ...btn,
  {
    ...center,
    ...mobileType.tab,
    height: '44px',
    padding: '0 4px',
    borderBottom: '2px solid transparent',
    color: mobileColors.sub,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    selectors: {
      '&[aria-current="page"]': { fontWeight: 700, borderBottomColor: colors.primary500, color: colors.primary500 },
    },
  },
])

export const chips = style({
  display: 'flex',
  gap: '8px',
  flexShrink: 0,
  margin: '-4px -20px',
  padding: '4px 20px',
  overflowX: 'auto',
  overscrollBehaviorX: 'contain',
  scrollbarWidth: 'none',
  '::-webkit-scrollbar': { display: 'none' },
})
export const chip = style([
  ...btn,
  {
    ...center,
    ...mobileType.bodyM,
    gap: '4px',
    height: '32px',
    padding: '0 12px',
    flexShrink: 0,
    borderRadius: '999px',
    border: `1px solid ${mobileColors.border}`,
    backgroundColor: colors.white,
    color: mobileColors.body,
    whiteSpace: 'nowrap',
    selectors: {
      '&[aria-pressed="true"]': {
        fontWeight: 700,
        borderColor: colors.primary500,
        backgroundColor: colors.primary500,
        color: colors.white,
      },
    },
  },
])
export const chipCount = style({
  ...mobileType.captionStrong,
  color: mobileColors.sub,
  selectors: { [`${chip}[aria-pressed="true"] &`]: { color: colors.white, opacity: 0.8 } },
})

export const status = style({
  ...row,
  ...mobileType.bodyM,
  gap: '8px',
  flexShrink: 0,
  color: colors.success500,
  whiteSpace: 'nowrap',
  selectors: {
    '&[data-tone="fail"]': { color: colors.error500 },
    '&[data-tone="pending"]': { color: mobileColors.sub },
  },
})
export const pendingDot = style({ width: '8px', height: '8px', borderRadius: '999px', backgroundColor: colors.gray300 })

export const kind = style({ ...row, ...mobileType.bodyMStrong, flexWrap: 'wrap', gap: '0 8px', color: mobileColors.sub })
export const kindClass = style({ ...truncateRules, maxWidth: '100%', color: colors.primary500 })
export const kindType = style({ flexShrink: 0 })
export const kindSub = style({ ...row, gap: '4px', maxWidth: '100%' })
export const kindBar = style({ width: '2px', height: '12px', flexShrink: 0, backgroundColor: colors.gray600 })
export const kindText = style({ ...truncateRules })
