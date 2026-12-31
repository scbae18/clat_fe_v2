import { globalStyle, style, type StyleRule } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import {
  mobileButtonReset,
  mobileCenter as center,
  mobileColors,
  mobileColumn as column,
  mobileFocus,
  mobileHitArea,
  mobileRow as row,
  mobileType,
} from '@/styles/tokens/mobile'

const btn: StyleRule[] = [mobileButtonReset, mobileFocus]
const line = `1px solid ${mobileColors.divider}`
const narrow = 'screen and (max-width: 359px)'

export const body = style({
  ...column,
  gap: '24px',
  padding: '8px 20px calc(40px + env(safe-area-inset-bottom, 0px))',
})
globalStyle(`${body} p, ${body} h2, ${body} h3`, { margin: 0 })

/* 프로필 머리 */
export const header = style({ ...row, gap: '16px' })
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
export const headerCopy = style({ ...column, gap: '4px', flex: 1 })
export const nameRow = style({ ...row, flexWrap: 'wrap', gap: '0 8px' })
export const name = style({ ...mobileType.titleCard, color: mobileColors.title, overflowWrap: 'anywhere' })
export const brandText = style({ ...mobileType.bodyM, flexShrink: 0, color: colors.primary500 })
export const sub = style({ ...mobileType.bodyM, color: mobileColors.sub, overflowWrap: 'anywhere' })
export const caption = style({ ...mobileType.caption, margin: 0, color: mobileColors.sub })

/* 구역 */
export const sections = style({ ...column })
export const section = style({
  ...column,
  gap: '4px',
  padding: '32px 0',
  selectors: {
    '& + &': { borderTop: line },
    '&[data-gap="md"]': { gap: '8px' },
    '&[data-gap="lg"]': { gap: '16px' },
  },
})
export const sectionHead = style({ ...row, gap: '8px' })
export const sectionTitle = style({ ...mobileType.titleSub, flex: 1, minWidth: 0, color: mobileColors.title })
export const stackHead = style({ ...column, alignItems: 'flex-start', gap: '8px' })
export const buttonRow = style({ ...row, flexWrap: 'wrap', gap: '8px' })

/* 항목 줄 */
export const item = style({
  ...row,
  ...mobileType.bodyM,
  gap: '16px',
  padding: '12px 0',
  borderBottom: line,
  color: mobileColors.title,
  selectors: {
    '&:last-child': { borderBottom: 'none' },
    '&[data-wide="true"]': { gap: '12px' },
  },
  '@media': { [narrow]: { gap: '12px' } },
})
export const itemLabel = style({
  width: '112px',
  flexShrink: 0,
  color: mobileColors.sub,
  '@media': { [narrow]: { width: '80px' } },
})
export const itemValue = style({ ...column, gap: '4px', flex: 1, overflowWrap: 'anywhere' })
export const itemTitle = style({ ...mobileType.bodyMStrong, color: mobileColors.title })
export const dangerTitle = style([itemTitle, { color: colors.error500 }])
export const editButton = style([
  ...btn,
  mobileHitArea('-14px -6px'),
  { ...center, width: '32px', height: '16px', flexShrink: 0, borderRadius: '8px' },
])

/* 요금제, 사용량 */
export const planBox = style({ ...column, gap: '4px', padding: '16px', borderRadius: '8px', backgroundColor: colors.gray50 })
export const planLine = style({ ...row, flexWrap: 'wrap', gap: '4px 8px' })
export const planName = style({ ...mobileType.bodyLStrong, color: mobileColors.title })
export const dueActions = style([buttonRow, { marginTop: '8px' }])
export const usage = style({ ...column, gap: '8px' })
export const usageHead = style({
  ...row,
  ...mobileType.bodyM,
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: '8px',
  color: mobileColors.body,
})
export const usageLabel = style({ fontWeight: 700 })
export const usageValue = style({ textAlign: 'right' })
/* 결제 수단 */
export const card = style({
  ...row,
  ...mobileType.bodyM,
  gap: '12px',
  padding: '12px 16px',
  borderRadius: '8px',
  border: `1px solid ${mobileColors.border}`,
  color: mobileColors.title,
  '@media': { [narrow]: { gap: '8px', padding: '12px' } },
})
export const cardCopy = style({ ...column, flex: 1, overflowWrap: 'anywhere' })
export const cardMore = style({ display: 'flex', margin: '-6px -8px -6px -4px' })
export const emptyLine = style({ ...mobileType.bodyM, padding: '12px 0', color: mobileColors.sub })

/* 거래 내역 */
export const invoices = style({ ...column })
export const invoice = style({ ...column, ...mobileType.bodyM, gap: '4px', padding: '12px 0', borderBottom: line })
export const invoiceTop = style({ ...row, gap: '8px' })
export const invoiceName = style({
  ...row,
  flex: 1,
  minHeight: '52px',
  borderRight: line,
  borderBottom: line,
  color: mobileColors.title,
  selectors: { [`${invoice}:last-child &`]: { borderBottom: 'none' } },
})
export const invoiceStatus = style({
  ...row,
  gap: '8px',
  width: '140px',
  minHeight: '52px',
  padding: '0 16px',
  flexShrink: 0,
  borderBottom: line,
  color: mobileColors.sub,
  selectors: {
    [`${invoice}:last-child &`]: { borderBottom: 'none' },
    '&[data-tone="success"]': { color: colors.success500 },
    '&[data-tone="error"]': { color: colors.error500 },
    '&[data-tone="warning"]': { color: colors.warning500 },
  },
  '@media': { [narrow]: { width: '120px', padding: '0 8px' } },
})
export const dot = style({ width: '8px', height: '8px', flexShrink: 0, borderRadius: '999px', backgroundColor: 'currentColor' })
export const invoiceMeta = style({ ...row, flexWrap: 'wrap', gap: '4px 12px', color: mobileColors.body })
export const invoiceCell = style({
  borderRight: line,
  borderBottom: line,
  whiteSpace: 'nowrap',
  selectors: { [`${invoice}:last-child &`]: { borderBottom: 'none' } },
})
export const receipt = style([
  mobileFocus,
  mobileHitArea('-8px'),
  { ...row, ...mobileType.bodyMStrong, gap: '2px', marginLeft: 'auto', color: colors.primary500, textDecoration: 'none' },
])
export const invoiceExtra = style({ ...row, justifyContent: 'space-between', gap: '12px', paddingTop: '8px' })

/* 시트 */
export const form = style({ ...column, gap: '16px', flexShrink: 0 })
export const codeRow = style({ ...row, gap: '8px' })
globalStyle(`${codeRow} > input`, { flex: 1 })
globalStyle(`${codeRow} > button`, { height: '50px' })

/* 요금제 변경 */
export const segment = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '4px',
  padding: '4px',
  flexShrink: 0,
  borderRadius: '8px',
  backgroundColor: colors.gray50,
})
export const segmentItem = style([
  ...btn,
  {
    ...center,
    ...mobileType.bodyM,
    height: '36px',
    borderRadius: '6px',
    color: mobileColors.sub,
    textAlign: 'center',
    selectors: { '&[aria-selected="true"]': { fontWeight: 700, backgroundColor: colors.white, color: colors.primary500 } },
  },
])
export const planList = style({ ...column, gap: '12px', flexShrink: 0 })
export const planCard = style({
  ...column,
  gap: '12px',
  padding: '16px',
  borderRadius: '8px',
  border: `1px solid ${mobileColors.border}`,
  backgroundColor: colors.white,
  selectors: { '&[data-on="true"]': { padding: '15.5px', border: `1.5px solid ${colors.primary500}` } },
})
export const checkout = style({ ...column, gap: '20px', flexShrink: 0 })
globalStyle(`${planCard} p, ${planCard} h3, ${checkout} p, ${checkout} h3`, { margin: 0 })
export const planCardHead = style({ ...row, justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' })
export const price = style({ ...column, alignItems: 'flex-end', flexShrink: 0 })
export const priceNum = style({ ...mobileType.numberM, color: mobileColors.title, whiteSpace: 'nowrap' })
export const priceUnit = style({ ...mobileType.bodyM, marginLeft: '2px', color: mobileColors.sub })
export const features = style({ ...column, ...mobileType.bodyM, gap: '4px', margin: 0, padding: 0, listStyle: 'none', color: mobileColors.body })
export const featureMuted = style({ color: mobileColors.sub })
export const planUsage = style({ ...column, gap: '8px', padding: '12px', borderRadius: '8px', backgroundColor: colors.gray50 })
export const foot = style({ ...column, alignItems: 'flex-start', gap: '8px', flexShrink: 0 })
export const link = style([mobileFocus, { color: colors.primary500, fontWeight: 700, textDecoration: 'none' }])
export const helpLink = style([link, mobileType.bodyMStrong])

export const selected = style({ ...row, gap: '12px', padding: '16px', borderRadius: '8px', backgroundColor: colors.gray50 })
export const cycle = style([
  ...btn,
  {
    ...column,
    gap: '4px',
    padding: '12px',
    borderRadius: '8px',
    border: `1px solid ${mobileColors.border}`,
    backgroundColor: colors.white,
    selectors: {
      '&[aria-checked="true"]': {
        padding: '11.5px',
        border: `1.5px solid ${colors.primary500}`,
        backgroundColor: colors.primary50,
      },
      '&:disabled': { opacity: 0.45, cursor: 'not-allowed' },
    },
  },
])
export const cycleName = style({
  ...mobileType.bodyMStrong,
  color: mobileColors.title,
  selectors: { [`${cycle}[aria-checked="true"] &`]: { color: colors.primary500 } },
})
export const method = style({
  ...row,
  ...mobileType.bodyMStrong,
  gap: '12px',
  minHeight: '50px',
  padding: '12px 16px',
  borderRadius: '8px',
  border: `1px solid ${mobileColors.border}`,
  color: mobileColors.title,
})
export const summary = style({ ...column, gap: '8px', padding: '16px', borderRadius: '8px', backgroundColor: colors.gray50 })
export const summaryLine = style({ ...row, ...mobileType.bodyM, justifyContent: 'space-between', gap: '12px', color: mobileColors.body })
export const summaryTotal = style({
  ...row,
  ...mobileType.bodyMStrong,
  justifyContent: 'space-between',
  gap: '12px',
  marginTop: '4px',
  paddingTop: '12px',
  borderTop: `1px solid ${mobileColors.border}`,
  color: mobileColors.title,
})
export const notes = style({ ...column, gap: '4px' })
export const agree = style({ display: 'flex', alignItems: 'flex-start', gap: '12px', flexShrink: 0 })
export const agreeBox = style([...btn, mobileHitArea('-10px'), { display: 'flex', flexShrink: 0, borderRadius: '4px' }])
export const agreeText = style({ ...mobileType.bodyM, flex: 1, minWidth: 0, color: mobileColors.body, cursor: 'pointer' })
globalStyle(`${agreeText} a`, { textDecoration: 'underline', whiteSpace: 'nowrap' })
