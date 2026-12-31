import { globalStyle, style, type StyleRule } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import {
  mobileButtonReset,
  mobileColors,
  mobileColumn as column,
  mobileFocus,
  mobileRow as row,
  mobileType,
} from '@/styles/tokens/mobile'

const btn: StyleRule[] = [mobileButtonReset, mobileFocus]

export const list = style({ ...column, gap: '8px', margin: 0, padding: 0, listStyle: 'none' })
export const card = style([
  ...btn,
  { ...column, gap: '4px', width: '100%', padding: '16px', borderRadius: '12px', backgroundColor: colors.white },
])
export const cardTop = style({ ...row, gap: '8px' })
export const cardDate = style({ ...mobileType.bodyLStrong, flex: 1, minWidth: 0, color: mobileColors.title })
export const sub = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.sub })

export const detail = style({ backgroundColor: colors.white })
globalStyle(`${detail} > header`, { backgroundColor: colors.white })
globalStyle(`${detail} > header`, {
  '@media': { 'screen and (max-width: 374px)': { paddingRight: '12px' } },
})
globalStyle(`${detail} > header > h1`, {
  '@media': { 'screen and (max-width: 374px)': { fontSize: '18px' } },
})
globalStyle(`${detail} > header > button:last-child`, {
  '@media': { 'screen and (max-width: 389px)': { gap: '4px', padding: '0 10px', fontSize: '13px' } },
})
export const body = style({ ...column, gap: '20px', padding: '8px 20px calc(40px + env(safe-area-inset-bottom, 0px))' })
export const head = style({ ...column, gap: '8px' })
export const date = style({ ...mobileType.titleCard, margin: 0 })
export const summary = style({ ...column, gap: '12px', padding: '20px', borderRadius: '16px', backgroundColor: colors.gray50 })

export const students = style({ ...column, margin: '0 -20px', padding: 0, listStyle: 'none' })
export const student = style({
  ...column,
  gap: '4px',
  padding: '0 20px',
  borderBottom: `1px solid ${mobileColors.divider}`,
})
export const studentRow = style({ ...column, gap: '16px', padding: '16px 0' })
export const nameRow = style({ ...row, justifyContent: 'space-between', gap: '8px' })
export const nameButton = style([
  ...btn,
  {
    ...row,
    ...mobileType.bodyL,
    flex: 1,
    gap: '8px',
    color: mobileColors.title,
    selectors: { '&[aria-expanded="true"]': { color: colors.primary500 } },
  },
])
export const lines = style({ ...column, gap: '8px', cursor: 'pointer' })
export const line = style({ ...row, ...mobileType.bodyM, gap: '8px', color: mobileColors.sub })
export const channel = style({ width: '44px', flexShrink: 0 })
export const phone = style({
  flex: 1,
  minWidth: 0,
  color: mobileColors.body,
  selectors: { '&[data-fail="true"]': { color: colors.error500 } },
})
export const guides = style({ ...column, gap: '8px' })
export const guide = style({ ...row, ...mobileType.bodyM, justifyContent: 'space-between', gap: '12px', color: mobileColors.sub })
export const messages = style({ ...column, gap: '16px', paddingBottom: '16px' })
export const message = style({ ...column, gap: '8px' })
export const messageCap = style({ ...row, flexWrap: 'wrap', gap: '4px 8px' })
export const messageTitle = style({ ...mobileType.bodyMStrong, color: mobileColors.title })
export const messageMeta = style({ ...mobileType.caption, color: mobileColors.sub })
export const messageBody = style({
  ...mobileType.bodyM,
  lineHeight: '24px',
  fontWeight: 400,
  margin: 0,
  padding: '16px 20px',
  borderRadius: '8px',
  backgroundColor: colors.gray50,
  color: mobileColors.title,
  whiteSpace: 'pre-wrap',
})
