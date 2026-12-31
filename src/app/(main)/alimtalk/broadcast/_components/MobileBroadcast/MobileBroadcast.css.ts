import { globalStyle, style, type StyleRule } from '@vanilla-extract/css'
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
const FOOTER_SPACE = 'calc(120px + env(safe-area-inset-bottom, 0px))'

/* 첫 화면 */
export const cards = style({ ...column, gap: '12px' })
export const card = style([
  ...btn,
  {
    ...row,
    gap: '12px',
    width: '100%',
    padding: '20px',
    borderRadius: '16px',
    backgroundColor: colors.white,
    boxShadow: mobileShadow.card,
  },
])
export const cardCopy = style({ ...column, flex: 1, gap: '4px' })
export const cardTitle = style({ ...mobileType.bodyLStrong, color: mobileColors.title })
export const cardText = style({ ...mobileType.bodyM, color: mobileColors.sub })
export const schedules = style({ ...column, gap: '16px', paddingTop: '8px' })
export const scheduleTime = style({ ...row, ...mobileType.bodyLStrong, gap: '6px', color: colors.primary500 })

/* 단계 */
export const flow = style({ ...column, flex: 1, gap: '8px', padding: `8px 0 ${FOOTER_SPACE}`, selectors: { '&[data-fill="true"]': { paddingBottom: 0 } } })
export const head = style({ ...row, flexWrap: 'wrap', justifyContent: 'space-between', gap: '4px 8px', padding: '0 20px' })
export const headTitle = style({ ...mobileType.titleSub, margin: 0, whiteSpace: 'nowrap' })
export const steps = style({ ...row, gap: '4px', margin: 0, padding: '4px 0', listStyle: 'none' })
export const stepsWide = style({ ...row, gap: '8px', margin: 0, padding: '4px 20px', listStyle: 'none' })
export const stepItem = style({ ...row })
globalStyle(`${stepsWide} > ${stepItem}`, { gap: '8px' })
export const step = style([
  ...btn,
  {
    ...mobileType.bodyM,
    color: mobileColors.sub,
    whiteSpace: 'nowrap',
    selectors: {
      '&[data-state="done"]': { color: mobileColors.title },
      '&[data-state="now"]': { fontWeight: 700, color: colors.primary500 },
      '&:disabled': { cursor: 'default' },
    },
    '@media': { 'screen and (max-width: 359px)': { fontSize: '12px' } },
  },
])
export const stack = style({ ...column, gap: '12px', selectors: { '&[data-fill="true"]': { flex: 1 } } })
export const panel = style({ ...column, gap: '8px', padding: '20px', backgroundColor: colors.white })
export const people = style([panel, { gap: '20px' }])
export const caption = style({ ...mobileType.caption, margin: 0, color: mobileColors.sub })

/* 수신자 */
export const tools = style({ ...column, gap: '4px', padding: '0 16px' })
export const toolRow = style({ ...row, flexWrap: 'wrap', justifyContent: 'space-between', gap: '4px 8px' })
export const selectAll = style([
  ...btn,
  {
    ...row,
    ...mobileType.bodyMStrong,
    gap: '8px',
    maxWidth: '100%',
    color: colors.primary500,
    selectors: { '&:disabled': { opacity: 0.45, cursor: 'not-allowed' } },
  },
])
export const selectAllText = style({ ...truncateRules })
export const clearAll = style({ ...row, gap: '12px', height: '24px' })
export const list = style({ ...column, margin: 0, padding: '0 16px', listStyle: 'none' })
export const item = style({
  borderBottom: `1px solid ${mobileColors.divider}`,
  selectors: { '&:first-child': { borderTop: `1px solid ${mobileColors.divider}` } },
})
export const recipient = style([
  ...btn,
  {
    ...row,
    gap: '12px',
    width: '100%',
    padding: '12px 0',
    selectors: {
      '&[aria-checked="true"]': {
        width: 'calc(100% + 32px)',
        margin: '4px -16px',
        padding: '8px 16px',
        borderRadius: '8px',
        backgroundColor: colors.primary50,
      },
      '&:disabled': { cursor: 'not-allowed' },
    },
  },
])
export const who = style({ ...row, flex: 1, flexWrap: 'wrap', gap: '0 8px' })
export const name = style({
  ...mobileType.bodyLStrong,
  ...truncateRules,
  maxWidth: '100%',
  color: mobileColors.title,
  selectors: { [`${recipient}:disabled &`]: { color: colors.gray300 } },
})
export const reason = style({ ...mobileType.caption, color: mobileColors.sub })
export const classLabel = style({
  ...mobileType.bodyM,
  ...truncateRules,
  maxWidth: '36%',
  flexShrink: 0,
  color: mobileColors.sub,
  selectors: {
    [`${recipient}[aria-checked="true"] &`]: { color: colors.primary500 },
    '&&[data-over="true"]': { color: colors.error500 },
  },
})

/* 작성 */
export const kind = style([
  ...btn,
  {
    ...row,
    gap: '8px',
    width: '100%',
    padding: '16px',
    borderRadius: '8px',
    border: `1px solid ${mobileColors.border}`,
    backgroundColor: colors.white,
    selectors: {
      '&[aria-checked="true"]': {
        padding: '15.5px',
        border: `1.5px solid ${colors.primary500}`,
        backgroundColor: colors.primary50,
      },
    },
  },
])
export const radio = style({
  width: '18px',
  height: '18px',
  flexShrink: 0,
  borderRadius: '999px',
  border: `1px solid ${colors.gray300}`,
  backgroundColor: colors.white,
  selectors: { [`${kind}[aria-checked="true"] &`]: { border: `5px solid ${colors.primary500}` } },
})
export const kindTitle = style({
  ...mobileType.bodyMStrong,
  color: mobileColors.title,
  selectors: { [`${kind}[aria-checked="true"] &`]: { color: colors.primary500 } },
})
export const counter = style({
  ...mobileType.caption,
  margin: 0,
  textAlign: 'right',
  color: mobileColors.sub,
  selectors: { '&[data-over="true"]': { color: colors.error500 } },
})

/* 미리보기 */
export const kakao = style({
  ...column,
  flex: 1,
  gap: '16px',
  padding: `24px 20px ${FOOTER_SPACE}`,
  backgroundColor: mobileColors.kakaoBg,
})
export const kakaoHead = style({ ...column, gap: '4px' })
export const kakaoCount = style([counter, { textAlign: 'left' }])
export const bubbleBody = style({ padding: '16px 16px 20px' })
export const filled = style({ color: colors.primary500 })

/* 하단 */
export const footer = style({
  ...column,
  position: 'fixed',
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: zIndex.footer,
  gap: '8px',
  padding: '8px 16px calc(20px + env(safe-area-inset-bottom, 0px))',
  backgroundColor: mobileColors.page,
  selectors: { '&[data-clear="true"]': { backgroundColor: 'transparent' } },
})
export const footerCount = style({ ...mobileType.bodyMStrong, flexShrink: 0, padding: '0 4px 0 12px', whiteSpace: 'nowrap' })
export const footerNote = style({ ...mobileType.caption, margin: 0, textAlign: 'center', color: colors.error500 })
export const footerButtons = style({ ...row, gap: '8px', width: '100%' })
globalStyle(`${footerButtons} > button[data-schedule="true"]:not(:disabled)`, {
  backgroundColor: colors.primary50,
  color: colors.primary500,
})
globalStyle(`${footerButtons} > button[data-tone="primary"]`, { padding: '0 8px' })
globalStyle(`${footerButtons} > button:not([data-tone="primary"])`, {
  '@media': { 'screen and (max-width: 374px)': { padding: '0 14px' } },
})
globalStyle(`${footerButtons} > button`, {
  '@media': { 'screen and (max-width: 359px)': { fontSize: '14px' } },
})
export const sending = style({ ...center, position: 'fixed', inset: 0, zIndex: zIndex.modal, padding: '20px', backgroundColor: mobileColors.dim })

/* 확인 창 */
export const dialog = style({
  ...column,
  gap: '16px',
  width: '100%',
  maxWidth: '342px',
  maxHeight: 'calc(100dvh - 40px)',
  padding: '24px',
  overflowY: 'auto',
  borderRadius: '24px',
  backgroundColor: colors.white,
  outline: 'none',
  '@media': { 'screen and (max-width: 359px)': { padding: '20px 16px' } },
})
globalStyle(`${dialog} > *`, { flexShrink: 0 })
export const dialogHead = style({ ...column, gap: '8px', textAlign: 'center' })
export const dialogTitle = style({ ...mobileType.titleCard, margin: 0, color: mobileColors.title })
export const dialogText = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.sub })
export const box = style({ ...column, gap: '8px', padding: '16px', borderRadius: '8px', backgroundColor: colors.gray50 })
export const boxRow = style({ ...row, ...mobileType.bodyM, gap: '12px', color: mobileColors.title })
export const boxLabel = style({ width: '72px', flexShrink: 0, color: mobileColors.sub })
export const boxValue = style({ flex: 1, minWidth: 0 })
export const boxLink = style({ display: 'flex', paddingLeft: '84px' })
export const rosterHead = style({ ...row, gap: '8px' })
export const rosterBack = style([...btn, { ...center, width: '32px', height: '32px', marginLeft: '-4px' }])
export const rosterChips = style({ ...row, flexWrap: 'wrap', gap: '8px' })
export const rosterName = style({ ...column, flex: 1 })
export const rosterClass = style({ ...mobileType.caption, ...truncateRules })
export const actions = style({ display: 'flex' })
globalStyle(`${actions} button`, { padding: '0 8px' })
globalStyle(`${actions} button`, { '@media': { 'screen and (max-width: 359px)': { fontSize: '14px' } } })

/* 예약 관리 */
export const savedBody = style({
  ...mobileType.bodyM,
  margin: 0,
  padding: '16px',
  borderRadius: '8px',
  backgroundColor: colors.gray50,
  color: mobileColors.title,
  whiteSpace: 'pre-wrap',
})
export const savedPeople = style({ ...column, ...mobileType.bodyM, gap: '8px', color: mobileColors.body })
export const tags = style({ ...row, gap: '6px' })
