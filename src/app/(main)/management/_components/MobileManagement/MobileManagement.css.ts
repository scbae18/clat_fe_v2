import { globalStyle, style, type StyleRule } from '@vanilla-extract/css'
import { colors, buttonStateOverlay } from '@/styles/tokens/colors'
import { zIndex } from '@/styles/tokens/zIndex'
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

const btn: StyleRule[] = [mobileButtonReset, mobileFocus]
const narrow = 'screen and (max-width: 359px)'
const disabled: StyleRule = { selectors: { '&:disabled': { opacity: 0.45, cursor: 'not-allowed' } } }

/* 공통 */
export const screen = style({})
globalStyle(`${screen} > header > button[aria-label="프로필 메뉴"]`, { backgroundColor: colors.primary100 })

export const tabs = style({ display: 'flex', gap: '24px', flexShrink: 0, borderBottom: `1px solid ${mobileColors.divider}` })
export const tab = style([
  ...btn,
  {
    ...center,
    ...mobileType.tab,
    height: '44px',
    padding: '0 4px',
    borderBottom: '2px solid transparent',
    color: mobileColors.sub,
    whiteSpace: 'nowrap',
    selectors: {
      '&[aria-selected="true"]': { fontWeight: 700, borderBottomColor: colors.primary500, color: colors.primary500 },
    },
  },
])

export const heading = style({
  ...row,
  ...mobileType.titleSub,
  gap: '8px',
  margin: 0,
  color: mobileColors.title,
  selectors: { '&[data-tight="true"]': { gap: '4px' } },
})
export const count = style({ color: colors.primary500, whiteSpace: 'nowrap' })
export const avatar = style({
  ...center,
  ...mobileType.captionStrong,
  width: '32px',
  height: '32px',
  flexShrink: 0,
  borderRadius: '999px',
  backgroundColor: colors.primary100,
  color: colors.primary500,
})
export const actions = style({ ...row, flexWrap: 'wrap', gap: '8px' })
export const danger = style([
  ...btn,
  disabled,
  {
    ...center,
    ...mobileType.bodyMStrong,
    height: '32px',
    padding: '0 12px',
    flexShrink: 0,
    borderRadius: '8px',
    backgroundColor: colors.error50,
    color: colors.error500,
    whiteSpace: 'nowrap',
    selectors: { '&[data-full="true"]': { width: '100%', height: '36px' } },
  },
])

/* 목록 */
export const body = style({ ...column, gap: '24px', padding: '8px 20px 72px' })
export const search = style({})
globalStyle(`${search} > label`, { height: '36px', borderColor: 'transparent' })
globalStyle(`${search} > label:focus-within`, { borderColor: colors.primary500 })
export const section = style({ ...column, gap: '12px' })
export const limit = style({
  ...mobileType.bodyM,
  marginLeft: 'auto',
  color: mobileColors.body,
  whiteSpace: 'nowrap',
  selectors: { '&[data-warn="true"]': { color: colors.warning500 } },
})
export const total = style({ ...mobileType.bodyM, color: mobileColors.sub })
export const toolbar = style({ ...row, justifyContent: 'space-between', gap: '12px', minHeight: '36px', padding: '0 4px' })
export const picker = style([...btn, { ...row, ...mobileType.bodyMStrong, gap: '4px', height: '36px', color: mobileColors.title }])
export const toolbarActions = style({ ...row, gap: '16px' })
globalStyle(`${toolbarActions} > button`, { minHeight: '36px' })
export const selectBar = style({
  ...row,
  position: 'sticky',
  top: 'calc(56px + env(safe-area-inset-top, 0px))',
  zIndex: zIndex.footer - 1,
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  gap: '8px',
  margin: '-8px 0',
  padding: '8px 0',
  backgroundColor: mobileColors.page,
  selectors: { '[data-attendance-bar="true"] &': { top: 'calc(96px + env(safe-area-inset-top, 0px))' } },
})

/* 반 카드 */
export const classList = style({ ...column, gap: '12px' })
export const classCard = style({
  ...column,
  position: 'relative',
  gap: '8px',
  padding: '16px 24px 24px',
  borderRadius: '8px',
  backgroundColor: colors.white,
  boxShadow: mobileShadow.card,
  selectors: { '&[data-ended="true"]': { backgroundColor: colors.gray50, boxShadow: 'none' } },
})
export const classTop = style({ ...row, gap: '8px', minHeight: '32px' })
export const classKind = style({ ...row, ...mobileType.captionStrong, flex: 1, gap: '8px', color: mobileColors.sub })
export const ellipsis = style({ ...truncateRules })
export const ended = style({ flexShrink: 0, color: colors.error500 })
export const period = style({ ...mobileType.caption, flexShrink: 0, color: mobileColors.sub })
export const more = style([
  ...btn,
  mobileHitArea('-6px'),
  { ...center, zIndex: 1, width: '32px', height: '32px', flexShrink: 0, borderRadius: '8px' },
])
export const className = style([
  ...btn,
  {
    ...mobileType.titleCard,
    color: mobileColors.title,
    '::after': { content: '""', position: 'absolute', inset: 0, borderRadius: '8px' },
    selectors: {
      [`${classCard}[data-ended="true"] &`]: { color: mobileColors.body },
      '&:focus-visible': { outline: 'none' },
      '&:focus-visible::after': { outline: `2px solid ${colors.primary500}`, outlineOffset: '2px' },
    },
  },
])
export const classMeta = style({
  ...row,
  ...mobileType.bodyM,
  flexWrap: 'wrap',
  gap: '4px 24px',
  color: mobileColors.body,
  selectors: { [`${classCard}[data-ended="true"] &`]: { justifyContent: 'space-between' } },
})
export const classMetaItem = style({ ...row, gap: '8px' })
export const addCard = style([
  ...btn,
  {
    ...center,
    ...mobileType.bodyL,
    flexDirection: 'column',
    gap: '16px',
    height: '136px',
    borderRadius: '8px',
    backgroundColor: colors.gray50,
    boxShadow: mobileShadow.card,
    color: mobileColors.disabled,
    selectors: { '&:active': { backgroundImage: buttonStateOverlay.gray12 } },
  },
])

/* 학생 카드 */
export const studentList = style({ ...column, gap: '8px' })
export const studentCard = style([
  ...btn,
  {
    ...column,
    gap: '8px',
    width: '100%',
    padding: '16px',
    borderRadius: '12px',
    backgroundColor: colors.white,
    '@media': { [narrow]: { padding: '14px 12px' } },
    selectors: {
      '&[data-surface="page"]': { backgroundColor: mobileColors.page },
      '&[aria-checked="true"]': { backgroundColor: colors.primary50, boxShadow: `inset 0 0 0 1.5px ${colors.primary500}` },
      '&:disabled': { cursor: 'default' },
      '&[data-locked="true"]': { backgroundColor: colors.gray50 },
    },
  },
])
export const studentTop = style({ ...row, ...mobileType.bodyMStrong, gap: '8px', width: '100%', color: mobileColors.title })
export const studentName = style({ ...truncateRules, flex: 1 })
export const remaining = style({
  ...mobileType.caption,
  flexShrink: 0,
  color: mobileColors.sub,
  selectors: { '&[data-low="true"]': { color: colors.error500 } },
})
export const studentGrid = style({
  display: 'flex',
  gap: 'clamp(8px, calc((100vw - 340px) * 0.64), 32px)',
  width: '100%',
  '@media': { [narrow]: { flexDirection: 'column' } },
})
export const studentLeft = style({ ...column, gap: '8px', flexShrink: 0 })
export const studentRight = style({
  ...column,
  flex: 1,
  gap: '8px',
  paddingLeft: '11px',
  borderLeft: `1px solid ${mobileColors.divider}`,
  '@media': { [narrow]: { paddingLeft: 0, paddingTop: '8px', borderLeft: 'none', borderTop: `1px solid ${mobileColors.divider}` } },
})
export const cell = style({ ...row, alignItems: 'flex-start', gap: '4px', minHeight: '20px' })
export const cellLabel = style({
  ...mobileType.caption,
  width: '64px',
  paddingTop: '2px',
  flexShrink: 0,
  color: mobileColors.sub,
  whiteSpace: 'nowrap',
  selectors: {
    [`${studentRight} &`]: { width: '42px', '@media': { [narrow]: { width: '64px' } } },
  },
})
export const cellValue = style({
  ...mobileType.bodyM,
  ...truncateRules,
  display: 'block',
  color: mobileColors.body,
  selectors: {
    '&[data-muted="true"]': { color: mobileColors.sub },
    [`${studentRight} &`]: { whiteSpace: 'normal', overflowWrap: 'anywhere' },
  },
})
export const rate = style({ ...row, gap: '8px', width: '91px', height: '20px' })
export const track = style({
  flex: 1,
  minWidth: 0,
  height: '8px',
  overflow: 'hidden',
  borderRadius: '999px',
  backgroundColor: colors.gray50,
  color: colors.primary500,
  selectors: { [`${rate}[data-low="true"] &`]: { color: colors.error500 } },
})
globalStyle(`${track} svg`, { display: 'block' })
export const rateValue = style({
  ...mobileType.bodyMStrong,
  flex: 1,
  textAlign: 'right',
  color: mobileColors.title,
  whiteSpace: 'nowrap',
  selectors: {
    [`${rate}[data-low="true"] &`]: { color: colors.error500 },
    [`${rate}[data-empty="true"] &`]: { color: mobileColors.sub },
  },
})
globalStyle(`${studentCard}[data-locked="true"] > *`, { opacity: 0.5 })

/* 일괄 등록 */
export const step = style({ ...column, gap: '12px', flexShrink: 0 })
export const stepHead = style({ ...row, ...mobileType.bodyLStrong, gap: '8px', margin: 0, color: mobileColors.title })
export const stepNumber = style({
  ...center,
  ...mobileType.captionStrong,
  width: '24px',
  height: '24px',
  borderRadius: '999px',
  backgroundColor: colors.primary100,
  color: colors.primary500,
})
export const stepText = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.sub })
export const hiddenInput = style({ display: 'none' })
export const dropzone = style([
  ...btn,
  {
    ...center,
    ...mobileType.bodyM,
    flexDirection: 'column',
    gap: '8px',
    padding: '28px 16px',
    borderRadius: '8px',
    border: `1px dashed ${mobileColors.border}`,
    backgroundColor: mobileColors.page,
    color: mobileColors.sub,
    textAlign: 'center',
  },
])
export const fileRow = style({
  ...row,
  ...mobileType.bodyMStrong,
  gap: '12px',
  padding: '12px 16px',
  borderRadius: '8px',
  backgroundColor: colors.primary50,
  color: mobileColors.title,
})
globalStyle(`${fileRow} > svg`, { flexShrink: 0 })

/* 반 상세 */
export const barTitle = style({ ...row, gap: '4px' })
export const barSub = style({ ...mobileType.bodyM, ...truncateRules, maxWidth: '45%', flexShrink: 1, color: mobileColors.sub, '@media': { [narrow]: { display: 'none' } } })
export const detailBody = style({
  ...column,
  gap: '12px',
  padding: '8px 0 calc(24px + env(safe-area-inset-bottom, 0px))',
  selectors: { '&[data-editing="true"]': { paddingBottom: 'calc(108px + env(safe-area-inset-bottom, 0px))' } },
})
export const panel = style({ ...column, gap: '16px', padding: '20px', backgroundColor: colors.white })
export const panelHead = style({ ...row, justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' })
export const infoList = style({ ...column, gap: '4px', margin: 0 })
export const infoRow = style({
  ...row,
  ...mobileType.bodyM,
  justifyContent: 'space-between',
  gap: '16px',
  padding: '12px 4px',
  color: mobileColors.sub,
  selectors: { '& + &': { borderTop: `1px solid ${mobileColors.divider}`, paddingTop: '16px' } },
})
globalStyle(`${infoRow} dt`, { flexShrink: 0 })
globalStyle(`${infoRow} dd`, { ...mobileType.bodyMStrong, minWidth: 0, margin: 0, textAlign: 'right', color: mobileColors.title })
export const roster = style({ ...column, gap: '8px', marginTop: '9px' })
export const dangerBox = style({ ...column, gap: '12px', padding: '16px', borderRadius: '12px', backgroundColor: mobileColors.page })
export const dangerTitle = style({ ...mobileType.bodyLStrong, margin: 0, color: mobileColors.title })
export const dangerText = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.sub, whiteSpace: 'pre-line' })
export const footer = style({
  position: 'fixed',
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: zIndex.footer,
  padding: '12px 20px calc(20px + env(safe-area-inset-bottom, 0px))',
  backgroundColor: mobileColors.bar,
})
