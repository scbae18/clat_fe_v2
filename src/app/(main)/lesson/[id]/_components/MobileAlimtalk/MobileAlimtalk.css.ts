import { globalStyle, keyframes, style, type StyleRule } from '@vanilla-extract/css'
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
  mobileType,
} from '@/styles/tokens/mobile'

const btn: StyleRule[] = [mobileButtonReset, mobileFocus]
const fadeIn = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } })
const kakaoText: StyleRule = { ...mobileType.bodyM, lineHeight: '24px', fontWeight: 400, color: mobileColors.title }

export const screen = style({
  ...column,
  position: 'fixed',
  inset: 0,
  zIndex: zIndex.bottomNav + 10,
  backgroundColor: mobileColors.page,
  color: mobileColors.title,
  wordBreak: 'keep-all',
  overflowWrap: 'break-word',
  outline: 'none',
  animation: `${fadeIn} 0.16s ease`,
})
export const scroll = style({
  ...column,
  flex: 1,
  minHeight: 0,
  gap: '12px',
  padding: '8px 0 calc(120px + env(safe-area-inset-bottom, 0px))',
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  selectors: { '&[data-note="true"]': { paddingBottom: 'calc(170px + env(safe-area-inset-bottom, 0px))' } },
})
globalStyle(`${scroll} > *`, { flexShrink: 0 })

export const tabs = style({
  display: 'flex',
  justifyContent: 'space-between',
  gap: '4px',
  padding: '0 16px',
  borderBottom: `1px solid ${mobileColors.divider}`,
})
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
    '@media': { 'screen and (max-width: 359px)': { fontSize: '16px' } },
  },
])

export const block = style({ ...column, gap: '10px', padding: '20px', backgroundColor: colors.white })
export const who = style([block, { gap: '8px' }])
export const faint = style({ ...mobileType.caption, margin: 0, color: colors.gray300 })
export const caption = style({ ...mobileType.caption, margin: 0, color: mobileColors.sub })
export const segments = style({ display: 'flex', gap: '8px' })
export const segment = style([
  ...btn,
  {
    ...center,
    ...mobileType.bodyL,
    flex: '1 0 0',
    height: '48px',
    borderRadius: '8px',
    border: `1px solid ${mobileColors.border}`,
    backgroundColor: colors.white,
    color: mobileColors.body,
    selectors: {
      '&[aria-pressed="true"]': {
        fontWeight: 700,
        border: `1.5px solid ${colors.primary500}`,
        backgroundColor: colors.primary50,
        color: colors.primary500,
      },
    },
  },
])

export const listHead = style({ ...row, justifyContent: 'space-between', padding: '0 16px' })
export const list = style({ ...column, margin: 0, padding: '0 16px', listStyle: 'none' })
export const recipient = style([
  ...btn,
  {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    width: '100%',
    padding: '12px 0',
    borderBottom: `1px solid ${mobileColors.divider}`,
    selectors: {
      '&[aria-checked="true"]': {
        width: 'calc(100% + 32px)',
        margin: '2px -16px',
        padding: '10px 16px',
        borderBottomColor: 'transparent',
        borderRadius: '16px',
        backgroundColor: colors.primary50,
      },
    },
  },
])
export const checkSlot = style({ ...center, height: '24px' })
export const checkOff = style({ width: '20px', height: '20px', borderRadius: '4px', backgroundColor: colors.disabledBg })
export const recipientCopy = style({ ...column, flex: 1, gap: '8px' })
export const name = style({
  ...mobileType.bodyLStrong,
  ...truncateRules,
  color: mobileColors.title,
  selectors: { [`${recipient}:disabled &`]: { color: colors.gray300 } },
})
export const phones = style({ ...column, ...mobileType.bodyM, gap: '4px', color: mobileColors.sub })
export const phoneLine = style({ display: 'flex', gap: '12px' })
export const phoneMissing = style({ color: colors.error500 })

export const notices = style({ ...column, gap: '8px', padding: '0 20px' })
export const checksToggle = style([...btn, { ...row, ...mobileType.bodyMStrong, justifyContent: 'space-between', color: colors.error500 }])
export const flip = style({ transform: 'rotate(180deg)' })
export const checkList = style({ ...column, margin: 0, padding: 0, listStyle: 'none', maxHeight: '160px', overflowY: 'auto' })
export const checkItem = style([...btn, { ...mobileType.bodyM, width: '100%', padding: '4px 0', color: mobileColors.body }])

export const summary = style([block, { gap: '12px', padding: '24px 20px' }])
export const summaryRow = style({ ...row, ...mobileType.bodyM, justifyContent: 'space-between', gap: '12px', color: mobileColors.sub })
globalStyle(`${summaryRow} > span:first-child`, { flexShrink: 0 })
export const summaryValue = style({ ...row, ...mobileType.bodyMStrong, flexWrap: 'wrap', justifyContent: 'flex-end', gap: '8px', color: mobileColors.title, textAlign: 'right' })
export const summaryActions = style({ ...row, justifyContent: 'space-between', gap: '8px' })
export const picker = style([
  ...btn,
  {
    ...row,
    ...mobileType.bodyM,
    gap: '8px',
    height: '32px',
    padding: '0 12px',
    borderRadius: '8px',
    border: `1px solid ${mobileColors.border}`,
    backgroundColor: colors.white,
  },
])
export const pickerText = style({ ...truncateRules })

export const kakao = style({ ...column, gap: '16px', padding: '24px 20px', backgroundColor: mobileColors.kakaoBg })
export const bubbles = style({ ...column, gap: '24px' })
export const message = style({ ...column, gap: '8px' })
export const sender = style({ ...row, ...mobileType.bodyM, gap: '8px', color: mobileColors.sub })
export const logo = style({ width: '36px', height: '36px', borderRadius: '14px', backgroundColor: colors.white, objectFit: 'cover' })
export const bubble = style({ ...column, overflow: 'hidden', borderRadius: '20px', backgroundColor: colors.white })
export const arrive = style({ ...kakaoText, padding: '12px 16px', backgroundColor: mobileColors.kakaoYellow })
export const bubbleBody = style({ ...column, gap: '16px', padding: '16px' })
export const bubbleText = style({ ...kakaoText, margin: 0, whiteSpace: 'pre-wrap' })
export const cta = style({
  ...center,
  ...mobileType.bodyLStrong,
  height: '46px',
  borderRadius: '8px',
  backgroundColor: colors.gray50,
  color: mobileColors.placeholder,
})

export const dashList = style([block, { gap: '24px', padding: '24px 20px', backgroundColor: mobileColors.surfaceSoft }])
export const dashRow = style([
  ...btn,
  {
    ...row,
    gap: '8px',
    width: '100%',
    padding: '12px 0',
    borderBottom: `1px solid ${mobileColors.divider}`,
    selectors: { 'li:first-child > &': { borderTop: `1px solid ${mobileColors.divider}` } },
  },
])
export const grow = style({ flex: 1, minWidth: 0 })
export const status = style({
  ...row,
  ...mobileType.bodyM,
  gap: '8px',
  flexShrink: 0,
  color: colors.success500,
  selectors: {
    '&[data-tone="warning"]': { color: colors.warning500 },
    '&[data-tone="error"]': { color: colors.error500 },
  },
})

export const footer = style({
  ...column,
  position: 'absolute',
  left: '16px',
  right: '16px',
  bottom: 'calc(24px + env(safe-area-inset-bottom, 0px))',
  zIndex: zIndex.footer + 1,
  gap: '8px',
})
export const footerNote = style({
  ...mobileType.caption,
  margin: 0,
  padding: '8px 12px',
  borderRadius: '12px',
  backgroundColor: colors.warning50,
  color: mobileColors.body,
  textAlign: 'center',
})
export const footerButtons = style({ ...row, gap: '8px', width: '100%' })
globalStyle(`${footerButtons} > button`, { padding: '0 14px' })
globalStyle(`${footerButtons} > button[data-tone="primary"]`, { padding: '0 8px' })
globalStyle(`${footerButtons} > button[data-schedule="true"]:not(:disabled)`, {
  backgroundColor: colors.primary50,
  color: colors.primary500,
})
globalStyle(`${footerButtons} > button`, {
  '@media': {
    'screen and (max-width: 374px)': { fontSize: '14px', padding: '0 10px' },
    'screen and (max-width: 339px)': { fontSize: '13px', padding: '0 8px' },
  },
})

export const sending = style({
  ...center,
  position: 'absolute',
  inset: 0,
  zIndex: zIndex.footer + 2,
  padding: '20px',
  backgroundColor: mobileColors.dim,
})
export const sendingCard = style({
  ...column,
  alignItems: 'center',
  gap: '12px',
  width: '100%',
  maxWidth: '320px',
  padding: '28px 24px',
  borderRadius: '24px',
  backgroundColor: colors.white,
  textAlign: 'center',
})
export const sendingTitle = style({ ...mobileType.titleSub, margin: 0 })
export const sub = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.sub, whiteSpace: 'pre-line' })

export const dateField = style({
  selectors: {
    '&&': {
      ...mobileType.bodyM,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      height: '44px',
      padding: '0 16px',
      border: `1px solid ${mobileColors.border}`,
      borderRadius: '8px',
      backgroundColor: colors.white,
      color: mobileColors.title,
      textAlign: 'left',
    },
  },
})
export const timeField = style({})
globalStyle(`${timeField} button`, {
  ...mobileType.bodyM,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  height: '44px',
  padding: '0 16px',
  border: `1px solid ${mobileColors.border}`,
  borderRadius: '8px',
  backgroundColor: colors.white,
  color: mobileColors.title,
})

export const caution = style({ ...mobileType.bodyMStrong, margin: 0, color: colors.error500, textAlign: 'center' })
export const roster = style({ ...column, margin: 0, padding: 0, listStyle: 'none', minHeight: '80px', maxHeight: '220px', overflowY: 'auto' })
export const rosterRow = style({
  ...row,
  ...mobileType.bodyM,
  justifyContent: 'space-between',
  gap: '8px',
  padding: '8px 0',
  color: mobileColors.sub,
  selectors: { '& + &': { borderTop: `1px solid ${mobileColors.divider}` } },
})

export const orderRow = style({
  ...column,
  position: 'relative',
  gap: '8px',
  padding: '12px 0',
  backgroundColor: colors.white,
  selectors: {
    '& + &': { borderTop: `1px solid ${mobileColors.divider}` },
    '&[data-dragging="true"]': { zIndex: 2 },
  },
})
export const orderTop = style({ ...row, gap: '8px' })
export const orderToggle = style([...btn, { ...row, ...mobileType.bodyMStrong, flex: 1, gap: '10px', color: mobileColors.title }])
export const orderBottom = style({ ...row, gap: '8px', paddingLeft: '30px' })
export const orderGrip = style([
  ...btn,
  {
    ...center,
    width: '32px',
    height: '40px',
    margin: '-8px -8px -8px -4px',
    flexShrink: 0,
    borderRadius: '8px',
    cursor: 'grab',
    touchAction: 'none',
  },
])

/* 대시보드 수정 */
export const editBody = style({ ...column, gap: '16px', padding: '0 20px' })
export const hello = style({ ...column, gap: '4px' })
export const helloTitle = style({ ...mobileType.bodyMStrong, margin: 0, color: colors.primary500 })
export const card = style({
  ...column,
  gap: '12px',
  padding: '20px',
  borderRadius: '16px',
  backgroundColor: colors.white,
  selectors: { '&[data-edit="true"]': { padding: '18.5px', border: `1.5px solid ${colors.primary300}` } },
})
export const cardHead = style({ ...row, flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px' })
export const cardTitle = style({ ...row, ...mobileType.bodyLStrong, gap: '8px', margin: 0, color: colors.primary500 })
export const fixed = style({ ...column, gap: '12px', margin: 0, padding: 0, listStyle: 'none', opacity: 0.56 })
export const pair = style({ ...row, ...mobileType.bodyL, alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', color: mobileColors.body })
export const pairValue = style({ ...mobileType.bodyLStrong, color: colors.primary500, textAlign: 'right', whiteSpace: 'pre-line' })
export const line = style({ ...mobileType.bodyL, margin: 0, color: mobileColors.body })
export const todo = style({
  ...row,
  gap: '8px',
  padding: '4px',
  selectors: { '& + &': { paddingTop: '16px', borderTop: `1px solid ${mobileColors.divider}` } },
})
export const todoCopy = style({ ...column, ...mobileType.bodyL, flex: 1, gap: '2px', color: mobileColors.title })
export const todoDate = style({
  ...mobileType.captionStrong,
  flexShrink: 0,
  color: mobileColors.body,
  selectors: { '&[data-late="true"]': { color: colors.error500 } },
})
export const recent = style({
  ...column,
  gap: '8px',
  selectors: { '& + &': { paddingTop: '12px', borderTop: `1px solid ${mobileColors.divider}` } },
})
export const recentTags = style({ ...row, flexWrap: 'wrap', gap: '6px' })
export const feedback = style({
  ...mobileType.bodyM,
  minHeight: '120px',
  alignContent: 'start',
  padding: '12px 16px',
  borderRadius: '8px',
  border: `1px solid ${mobileColors.border}`,
  backgroundColor: colors.white,
  color: mobileColors.title,
  selectors: { '&:focus-within': { borderColor: colors.primary500 } },
})
export const memo = style([feedback, { minHeight: '88px' }])
export const feedbackFoot = style({ ...row, ...mobileType.caption, justifyContent: 'space-between', gap: '8px', color: mobileColors.sub })
export const chart = style({ display: 'block', width: '100%', height: 'auto' })
export const rate = style({ ...mobileType.numberL, color: colors.primary500 })
export const seen = style({ ...column, alignItems: 'flex-end', flexShrink: 0, paddingLeft: '8px', whiteSpace: 'nowrap' })
export const seenCount = style({ ...mobileType.bodyMStrong, color: mobileColors.title })
