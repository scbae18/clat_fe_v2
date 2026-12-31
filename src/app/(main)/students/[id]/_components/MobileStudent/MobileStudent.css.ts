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
const narrow = 'screen and (max-width: 359px)'
const disabled: StyleRule = { selectors: { '&:disabled': { opacity: 0.45, cursor: 'not-allowed' } } }

export const screen = style({})
globalStyle(`${screen} > header`, { paddingRight: '20px' })
globalStyle(`${screen} > header > button[aria-label="프로필 메뉴"]`, { backgroundColor: colors.primary100 })
export const help = style([...btn, { ...center, width: '40px', height: '40px', flexShrink: 0, borderRadius: '8px' }])

export const body = style({ ...column, gap: '24px', padding: '8px 0 72px' })
export const top = style({ display: 'flex', padding: '0 20px' })
globalStyle(`${top} > button`, { height: '40px' })
export const stack = style({ ...column, gap: '12px' })
export const panel = style({
  ...column,
  gap: '16px',
  padding: '24px',
  backgroundColor: colors.white,
  '@media': { [narrow]: { padding: '20px 16px' } },
  selectors: { '&[data-gap="sm"]': { gap: '12px' } },
})
export const head = style({ ...row, justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' })
export const caption = style({
  ...mobileType.caption,
  margin: 0,
  color: mobileColors.sub,
  selectors: {
    '&[data-tone="success"]': { color: colors.success500 },
    '&[data-tone="error"]': { color: colors.error500 },
  },
})

/* 프로필 */
export const profileHead = style({ ...row, gap: '12px' })
export const avatar = style({
  ...center,
  ...mobileType.bodyLStrong,
  width: '48px',
  height: '48px',
  flexShrink: 0,
  borderRadius: '999px',
  backgroundColor: colors.primary100,
  color: colors.primary500,
})
export const name = style({ ...mobileType.titleCard, flex: 1, minWidth: 0, margin: 0 })
export const info = style({ ...column, ...mobileType.bodyM, gap: '8px', margin: 0 })
export const infoRow = style({ display: 'flex', justifyContent: 'space-between', gap: '16px', color: mobileColors.sub })
globalStyle(`${infoRow} dt`, { flexShrink: 0 })
globalStyle(`${infoRow} dd`, { ...column, margin: 0, textAlign: 'right', color: mobileColors.title })

export const memo = style({
  ...mobileType.bodyM,
  width: '100%',
  height: '96px',
  padding: '12px 16px',
  borderRadius: '8px',
  border: `1px solid ${mobileColors.border}`,
  outline: 'none',
  resize: 'none',
  backgroundColor: colors.white,
  color: mobileColors.title,
  fontFamily: 'inherit',
  '::placeholder': { color: mobileColors.placeholder },
  selectors: { '&:focus:not(:read-only)': { borderColor: colors.primary500 } },
})

/* 지표 */
export const metrics = style({ display: 'flex', padding: '8px 12px', backgroundColor: colors.white, '@media': { [narrow]: { padding: '8px 4px' } } })
export const metric = style({
  ...column,
  flex: '1 1 0',
  gap: '4px',
  padding: '16px 12px',
  '@media': { [narrow]: { padding: '12px 8px' } },
  selectors: { '& + &': { borderLeft: `1px solid ${mobileColors.divider}` } },
})
export const metricLabel = style({
  ...mobileType.bodyM,
  color: mobileColors.sub,
  whiteSpace: 'nowrap',
  '@media': { 'screen and (max-width: 389px)': { fontSize: '12px' } },
})
export const metricValue = style({ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', columnGap: '4px' })
export const metricNumber = style({ ...mobileType.numberL, color: mobileColors.title, '@media': { [narrow]: { fontSize: '24px' } } })
export const metricUnit = style({ ...mobileType.bodyM, color: mobileColors.body, whiteSpace: 'nowrap' })
export const delta = style({
  ...mobileType.captionStrong,
  paddingBottom: '6px',
  color: colors.success500,
  whiteSpace: 'nowrap',
  selectors: { '&[data-down="true"]': { color: colors.error500 } },
})

/* 미완료 */
export const items = style({ ...column })
export const item = style({
  ...row,
  gap: '8px',
  padding: '4px 0',
  selectors: { '& + &': { marginTop: '12px', paddingTop: '16px', borderTop: `1px solid ${mobileColors.divider}` } },
})
export const itemOpen = style([...btn, disabled, { ...row, flex: 1, gap: '12px' }])
export const itemCopy = style({ ...column, flex: 1, gap: '4px' })
export const itemName = style({ ...mobileType.bodyMStrong, color: mobileColors.title })

/* 점수 추이 */
export const tabBody = style({ ...column, gap: '16px' })
export const periods = style({
  display: 'flex',
  gap: '8px',
  margin: '-4px -24px',
  padding: '4px 24px',
  overflowX: 'auto',
  overscrollBehaviorX: 'contain',
  scrollbarWidth: 'none',
  '::-webkit-scrollbar': { display: 'none' },
  '@media': { [narrow]: { margin: '-4px -16px', padding: '4px 16px' } },
})
export const legend = style({ ...column, gap: '8px' })
export const legendKeys = style({ ...row, ...mobileType.caption, flexWrap: 'wrap', gap: '8px 16px', color: mobileColors.body })
export const legendKey = style({ ...row, gap: '4px' })
globalStyle(`${legendKey} svg`, { flexShrink: 0 })
export const chart = style({ display: 'block', width: '100%', overflow: 'visible', fontFamily: 'inherit', letterSpacing: '-0.04em' })
export const hit = style({ fill: 'transparent', cursor: 'pointer', outline: 'none' })
export const detail = style({ ...column, ...mobileType.bodyM, gap: '8px', padding: '16px', borderRadius: '8px', backgroundColor: colors.gray50 })
export const detailSeries = style({ ...column, gap: '4px' })
export const detailRow = style({ ...row, justifyContent: 'space-between', gap: '12px', color: mobileColors.sub })
globalStyle(`${detailRow} > :last-child`, { color: mobileColors.title, textAlign: 'right' })

export const ai = style({ ...column, gap: '12px', padding: '20px', borderRadius: '8px', backgroundColor: colors.primary50 })
export const aiHead = style({ ...row, justifyContent: 'space-between', gap: '8px' })
export const aiLabel = style({ ...mobileType.captionStrong, margin: 0, color: colors.primary500 })
export const aiSection = style({ ...column, gap: '4px' })
export const aiText = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.title, whiteSpace: 'pre-line' })
export const aiList = style({ ...mobileType.bodyM, margin: 0, paddingLeft: '18px', listStyle: 'disc', color: mobileColors.title })

/* 이력 */
export const list = style({ ...column, margin: 0, padding: 0, listStyle: 'none' })
export const entry = style({ ...column, gap: '8px', padding: '12px 0', borderBottom: `1px solid ${mobileColors.divider}` })
export const entryOpen = style([...btn, { ...column, gap: '8px', width: '100%' }])
export const entryTop = style({ ...row, ...mobileType.bodyMStrong, gap: '8px', width: '100%', color: mobileColors.title })
export const entryTitle = style({ flex: 1, minWidth: 0 })
export const entryRow = style({ ...row, width: '100%', gap: '8px' })
export const entryLabel = style({ ...mobileType.caption, width: '72px', flexShrink: 0, color: mobileColors.sub })
export const entryValue = style({
  ...mobileType.bodyM,
  flex: 1,
  minWidth: 0,
  color: mobileColors.sub,
  selectors: { '&[data-strong="true"]': { color: mobileColors.body } },
})
export const status = style({
  ...row,
  ...mobileType.bodyM,
  gap: '8px',
  color: mobileColors.sub,
  selectors: {
    '&[data-tone="brand"]': { color: colors.primary500 },
    '&[data-tone="success"]': { color: colors.success500 },
    '&[data-tone="warning"]': { color: colors.warning500 },
    '&[data-tone="error"]': { color: colors.error500 },
    [`${entryTop} > &`]: { flexShrink: 0, whiteSpace: 'nowrap' },
  },
  '::before': { content: '""', width: '8px', height: '8px', flexShrink: 0, borderRadius: '999px', backgroundColor: 'currentColor' },
})
export const expanded = style({
  ...column,
  gap: '8px',
  padding: '16px',
  borderBottom: `1px solid ${mobileColors.divider}`,
  backgroundColor: colors.gray50,
})
export const message = style({ ...column, gap: '8px', selectors: { '& + &': { marginTop: '8px' } } })
export const messageBox = style({
  ...mobileType.bodyM,
  fontWeight: 400,
  lineHeight: '24px',
  margin: 0,
  padding: '16px',
  borderRadius: '8px',
  backgroundColor: colors.white,
  color: mobileColors.title,
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
})
export const statusRow = style({ ...row, flexWrap: 'wrap', gap: '4px 16px' })
