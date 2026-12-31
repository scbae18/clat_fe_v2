import { globalStyle, style, type StyleRule } from '@vanilla-extract/css'
import { colors, buttonStateOverlay } from '@/styles/tokens/colors'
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

export const body = style({ ...column, flex: 1, gap: '12px', paddingTop: '8px' })
globalStyle(`${body} p, ${body} h2, ${body} h3`, { margin: 0 })

export const tabs = style({
  display: 'flex',
  gap: '24px',
  flexShrink: 0,
  padding: '0 20px',
  overflowX: 'auto',
  scrollbarWidth: 'none',
  boxShadow: `inset 0 -1px 0 ${mobileColors.divider}`,
  '::-webkit-scrollbar': { display: 'none' },
})
export const tab = style([
  ...btn,
  {
    ...center,
    ...mobileType.tab,
    height: '44px',
    padding: '0 4px',
    flexShrink: 0,
    borderBottom: '2px solid transparent',
    color: mobileColors.sub,
    whiteSpace: 'nowrap',
    selectors: {
      '&&:focus-visible': { outlineOffset: '-2px' },
      '&[aria-selected="true"]': { fontWeight: 700, borderBottomColor: colors.primary500, color: colors.primary500 },
    },
  },
])

export const main = style({ ...column, flex: 1, gap: '24px' })
export const panels = style({ ...column, gap: '12px' })
export const panel = style({
  ...column,
  gap: '4px',
  padding: '24px',
  backgroundColor: colors.white,
  selectors: { '&[data-gap="md"]': { gap: '12px' } },
  '@media': { [narrow]: { padding: '20px' } },
})
export const head = style({ ...row, gap: '8px' })
export const title = style({ ...mobileType.titleSub, flex: 1, minWidth: 0, color: mobileColors.title })
export const more = style([
  ...btn,
  mobileHitArea('-10px -6px'),
  { ...row, ...mobileType.bodyMStrong, gap: '4px', flexShrink: 0, color: mobileColors.body, whiteSpace: 'nowrap' },
])

/* 펼치는 줄 */
export const block = style({
  ...column,
  borderBottom: line,
  scrollMarginTop: 'calc(72px + env(safe-area-inset-top, 0px))',
  selectors: { '&:last-child': { borderBottom: 'none' } },
})
export const hit = style([
  ...btn,
  {
    ...row,
    ...mobileType.bodyM,
    gap: '8px',
    width: '100%',
    padding: '12px 0',
    color: mobileColors.title,
    selectors: {
      '&[data-kind="update"]': { alignItems: 'flex-start', gap: '16px', padding: '16px 0' },
      '&[data-kind="faq"]': { gap: '12px' },
      '&[data-kind="manual"]': { gap: '16px', borderBottom: line },
      '&[data-kind="manual"]:last-child': { borderBottom: 'none' },
      '&:disabled': { cursor: 'default' },
    },
    '@media': { [narrow]: { selectors: { '&[data-kind="update"], &[data-kind="manual"]': { gap: '12px' } } } },
  },
])
export const pin = style({ ...row, gap: '8px', flexShrink: 0, color: colors.primary500 })
export const pinBar = style({ width: '1.5px', height: '12px', backgroundColor: colors.primary500 })
export const grow = style({ flex: 1, minWidth: 0, overflowWrap: 'anywhere' })
export const caption = style({ ...mobileType.caption, flexShrink: 0, color: mobileColors.sub })
export const copy = style({ ...column, gap: '4px', flex: 1, overflowWrap: 'anywhere' })
export const strong = style({ ...mobileType.bodyMStrong, color: mobileColors.title })
export const date = style({ ...mobileType.bodyMStrong, width: '40px', flexShrink: 0, color: colors.primary500, whiteSpace: 'nowrap' })
export const mark = style({ ...mobileType.bodyMStrong, flexShrink: 0, color: colors.primary500 })

export const answerWrap = style({ paddingBottom: '12px', marginTop: '-4px' })
export const answer = style({
  ...column,
  ...mobileType.bodyM,
  gap: '12px',
  padding: '12px 16px',
  borderRadius: '8px',
  backgroundColor: colors.gray50,
  color: mobileColors.body,
  overflowWrap: 'anywhere',
})
export const pre = style({ whiteSpace: 'pre-wrap' })

export const detailWrap = style({ paddingBottom: '16px', marginTop: '-4px' })
export const detail = style({
  ...column,
  gap: '16px',
  padding: '20px',
  borderRadius: '8px',
  backgroundColor: colors.gray50,
  '@media': { [narrow]: { padding: '16px' } },
})
export const detailItem = style({ display: 'flex', alignItems: 'flex-start', gap: '12px', minWidth: 0 })
export const index = style({
  ...center,
  ...mobileType.captionStrong,
  width: '24px',
  height: '24px',
  flexShrink: 0,
  borderRadius: '999px',
  backgroundColor: colors.primary500,
  color: colors.white,
})
export const detailText = style({ ...mobileType.bodyM, color: mobileColors.body, whiteSpace: 'pre-wrap' })
export const shot = style({
  display: 'block',
  width: '100%',
  height: 'auto',
  marginTop: '4px',
  borderRadius: '8px',
  backgroundColor: colors.white,
})

/* 사용 매뉴얼 */
export const start = style({ ...row, gap: '12px', padding: '16px', borderRadius: '8px', backgroundColor: colors.primary50 })
export const kicker = style({ ...mobileType.captionStrong, color: colors.primary500 })
export const startTitle = style({ ...mobileType.bodyLStrong, color: mobileColors.title })
export const step = style({ ...mobileType.captionStrong, minWidth: '38px', flexShrink: 0, color: colors.primary500, whiteSpace: 'nowrap' })

/* 자주 묻는 질문 */
export const filters = style({
  display: 'flex',
  gap: '8px',
  margin: '8px -24px 4px',
  padding: '4px 24px',
  overflowX: 'auto',
  scrollbarWidth: 'none',
  '::-webkit-scrollbar': { display: 'none' },
  '@media': { [narrow]: { margin: '8px -20px 4px', padding: '4px 20px' } },
})
export const group = style({ ...column, selectors: { '& + &': { marginTop: '20px' } } })
export const groupTitle = style({ ...mobileType.bodyMStrong, padding: '8px 0 4px', color: mobileColors.sub })
export const tableList = style({ ...column, gap: '8px' })
export const tableCard = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '8px 12px',
  padding: '12px',
  borderRadius: '8px',
  backgroundColor: colors.white,
})
globalStyle(`${tableCard} > p`, { gridColumn: '1 / -1' })
export const tableLine = style({ ...column, ...mobileType.caption, margin: 0 })
export const tableKey = style({ color: mobileColors.sub })
export const tableValue = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.title })

/* 문의 */
export const contact = style({ ...column, gap: '12px', selectors: { '& + &': { marginTop: '12px', paddingTop: '24px', borderTop: line } } })
export const contactText = style({ ...mobileType.bodyM, color: mobileColors.sub })
export const kakao = style([
  mobileFocus,
  {
    ...center,
    ...mobileType.bodyMStrong,
    height: '44px',
    padding: '0 16px',
    borderRadius: '8px',
    backgroundColor: mobileColors.kakaoYellow,
    color: mobileColors.title,
    textDecoration: 'none',
    selectors: { '&:active': { backgroundImage: buttonStateOverlay.gray12 } },
  },
])
export const contactActions = style({ ...column, gap: '8px' })
globalStyle(`${contactActions} > button`, { height: '44px' })

/* 하단 */
export const footer = style({
  ...column,
  ...mobileType.caption,
  gap: '8px',
  marginTop: 'auto',
  padding: '24px 20px calc(24px + env(safe-area-inset-bottom, 0px))',
  borderTop: line,
  color: mobileColors.sub,
})
export const links = style({ ...row, alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px 16px' })
export const brand = style({ ...mobileType.bodyMStrong, color: mobileColors.title })
export const link = style([
  ...btn,
  mobileHitArea('-10px -4px'),
  { ...mobileType.caption, color: mobileColors.body, textDecoration: 'none', whiteSpace: 'nowrap' },
])
