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

export const saveStatus = style({ ...mobileType.caption, flexShrink: 0, paddingRight: '8px', color: mobileColors.sub })
export const body = style({ ...column, gap: '24px', padding: '8px 20px 40px' })
export const toolbar = style({ ...row, justifyContent: 'space-between', gap: '8px' })
export const select = style([
  ...btn,
  {
    ...row,
    ...mobileType.bodyM,
    gap: '8px',
    height: '36px',
    padding: '0 12px',
    borderRadius: '8px',
    border: `1px solid ${mobileColors.border}`,
    backgroundColor: colors.white,
  },
])
export const selectText = style({ ...truncateRules })

export const section = style({ ...column, gap: '16px', selectors: { '&[data-tight="true"]': { gap: '12px' } } })
export const head = style({ ...row, gap: '8px' })
export const headCopy = style({ ...column, flex: 1, gap: '4px' })
export const heading = style({ ...mobileType.titleSub, margin: 0 })
export const hint = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.sub })

export const commonList = style({ ...column, gap: '4px' })
export const commonCard = style({
  ...column,
  ...mobileType.bodyM,
  gap: '8px',
  padding: '12px 16px',
  borderRadius: '12px',
  backgroundColor: colors.white,
  selectors: { '&:focus-within': { boxShadow: `inset 0 0 0 1px ${colors.primary500}` } },
})
export const commonTop = style({ ...row, gap: '8px', height: '20px' })
export const commonLabel = style({ ...mobileType.bodyMStrong, ...truncateRules, flex: 1, color: mobileColors.body })
export const addRow = style({ ...row, paddingTop: '8px' })
export const suggestions = style({ ...column, gap: '8px', paddingTop: '4px' })
export const suggestionTitle = style({ ...mobileType.captionStrong, margin: 0, color: colors.primary500 })
export const suggestion = style([
  ...btn,
  { ...column, gap: '4px', padding: '10px 12px', borderRadius: '8px', backgroundColor: colors.primary50 },
])
export const suggestionMeta = style({ ...row, ...mobileType.caption, flexWrap: 'wrap', gap: '6px', color: mobileColors.sub })
export const suggestionKind = style({ ...mobileType.captionStrong, color: colors.primary500 })
export const suggestionText = style({ ...mobileType.bodyM, color: mobileColors.title, whiteSpace: 'pre-line' })
export const suggestionSub = style({ ...mobileType.caption, color: mobileColors.sub })
export const form = style({ ...column, gap: '16px' })

export const tabBar = style({ display: 'flex', alignItems: 'stretch', borderBottom: `1px solid ${mobileColors.divider}` })
export const tabs = style({
  display: 'flex',
  flex: 1,
  minWidth: 0,
  gap: '20px',
  overflowX: 'auto',
  scrollbarWidth: 'none',
  '::-webkit-scrollbar': { display: 'none' },
})
export const tab = style([
  ...btn,
  {
    ...center,
    ...mobileType.bodyL,
    height: '44px',
    padding: '0 4px',
    flexShrink: 0,
    borderBottom: '2px solid transparent',
    color: mobileColors.sub,
    whiteSpace: 'nowrap',
    selectors: {
      '&[aria-selected="true"]': { fontWeight: 700, borderBottomColor: colors.primary500, color: colors.primary500 },
    },
  },
])
export const tabAdd = style([
  ...btn,
  {
    ...center,
    position: 'relative',
    width: '43px',
    flexShrink: 0,
    backgroundColor: mobileColors.page,
    boxShadow: mobileShadow.tabEdge,
    clipPath: 'inset(4px 0 4px -12px)',
  },
])

export const panel = style({ ...column, gap: '8px', padding: '12px 16px', borderRadius: '12px', backgroundColor: colors.white })
export const panelHead = style({ ...row, gap: '12px', minHeight: '32px' })
export const spacer = style({ flex: 1 })
const softInput: StyleRule = {
  ...mobileType.bodyM,
  minWidth: 0,
  height: '28px',
  padding: '4px 16px',
  border: 'none',
  outline: 'none',
  borderRadius: '8px',
  backgroundColor: colors.gray50,
  color: mobileColors.title,
  fontFamily: 'inherit',
  '::placeholder': { color: mobileColors.placeholder },
  selectors: { '&:focus': { boxShadow: `inset 0 0 0 1px ${colors.primary500}` } },
}
export const comment = style({ ...softInput, flex: 1 })
export const scoreMax = style({ ...row, ...mobileType.bodyM, gap: '4px', flexShrink: 0, color: mobileColors.sub })
export const scoreRow = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.sub, textAlign: 'right' })
export const maxInput = style({ ...softInput, width: '56px', height: '28px', padding: '4px 8px', textAlign: 'center' })
export const extraTag = style([
  ...btn,
  {
    ...row,
    ...mobileType.caption,
    gap: '4px',
    height: '28px',
    padding: '0 8px 0 10px',
    borderRadius: '8px',
    backgroundColor: colors.gray50,
    color: mobileColors.body,
  },
])

export const rows = style({ ...column, margin: 0, padding: 0, listStyle: 'none' })
export const studentRow = style({
  ...row,
  flexWrap: 'wrap',
  gap: '8px',
  padding: '12px 0',
  borderBottom: `1px solid ${mobileColors.divider}`,
  selectors: {
    '&:last-child': { borderBottom: 'none' },
    '&[data-stack="true"]': { flexDirection: 'column', alignItems: 'stretch' },
  },
})
export const studentName = style([
  ...btn,
  {
    ...mobileType.bodyMStrong,
    ...truncateRules,
    flex: '1 0 56px',
    minHeight: '32px',
    color: mobileColors.title,
    selectors: {
      [`${studentRow}[data-locked="true"] &`]: { color: colors.gray300 },
      [`${studentRow}[data-stack="true"] &`]: { flex: 'none', minHeight: '24px' },
    },
  },
])
export const studentStatic = style({ alignContent: 'center', cursor: 'default' })
export const rowChips = style({ ...row, flexWrap: 'wrap', justifyContent: 'flex-end', gap: '8px', maxWidth: '100%' })
export const scoreCell = style({ ...row, ...mobileType.bodyM, gap: '6px', color: mobileColors.sub })
export const scoreInput = style({ ...softInput, width: '88px', height: '36px', padding: '0 12px', textAlign: 'right' })
export const textCell = style({
  ...mobileType.bodyM,
  padding: '8px 12px',
  borderRadius: '8px',
  backgroundColor: colors.gray50,
  selectors: { '&:focus-within': { boxShadow: `inset 0 0 0 1px ${colors.primary500}` } },
})
export const inline = style({ ...row, gap: '8px' })

export const footer = style({
  ...column,
  position: 'fixed',
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: zIndex.footer,
  gap: '8px',
  padding: '12px 16px calc(24px + env(safe-area-inset-bottom, 0px))',
  backgroundColor: mobileColors.bar,
})
export const footerProgress = style({ ...row, gap: '12px', padding: '0 4px' })
export const footerLabel = style({ ...mobileType.bodyLStrong, color: mobileColors.title })
export const footerCount = style({ ...mobileType.bodyM, color: mobileColors.body })

export const missing = style({ ...center, ...column, alignItems: 'center', gap: '12px', padding: '120px 20px', textAlign: 'center' })
