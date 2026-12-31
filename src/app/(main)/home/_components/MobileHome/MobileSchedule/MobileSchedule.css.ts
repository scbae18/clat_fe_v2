import { createVar, keyframes, style, styleVariants, type StyleRule } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { zIndex } from '@/styles/tokens/zIndex'
import { truncateRules } from '@/styles/tokens/textOverflow'
import {
  mobileButtonReset,
  mobileColors,
  mobileFocus,
  mobileGlass,
  mobileShadow,
  mobileType,
} from '@/styles/tokens/mobile'

const column: StyleRule = { display: 'flex', flexDirection: 'column', minWidth: 0 }
const row: StyleRule = { display: 'flex', alignItems: 'center', minWidth: 0 }
const center: StyleRule = { display: 'flex', alignItems: 'center', justifyContent: 'center' }
const hitArea = (inset: string): StyleRule => ({
  position: 'relative',
  '::after': { content: '""', position: 'absolute', inset },
})

const tone = createVar()

export const toneVar = styleVariants({
  lesson: { vars: { [tone]: colors.primary500 } },
  consult: { vars: { [tone]: colors.success500 } },
  notice: { vars: { [tone]: colors.warning500 } },
  exam: { vars: { [tone]: colors.error500 } },
  other: { vars: { [tone]: colors.gray600 } },
})

const fadeIn = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } })

/* 홈 일정 */
export const section = style({ ...column, gap: '20px' })
export const top = style({ ...column, gap: '20px' })
export const head = style({ ...row, gap: '8px' })
export const headTitle = style({ ...mobileType.titleSub, ...truncateRules, flex: 1, margin: 0, color: mobileColors.title })
export const strip = style({ display: 'flex', alignItems: 'flex-start', touchAction: 'pan-y' })
export const stripDay = style([
  mobileButtonReset,
  mobileFocus,
  {
    flex: '1 0 0',
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    padding: '12px 0 10px',
    borderRadius: '16px',
    color: mobileColors.title,
    selectors: {
      '&[aria-pressed="true"]': {
        backgroundColor: colors.white,
        boxShadow: mobileShadow.cardSoft,
        color: colors.primary500,
      },
      '&[data-today="true"][aria-pressed="false"]': { backgroundColor: colors.primary50 },
    },
  },
])
export const stripWeekday = style({
  ...mobileType.bodyM,
  color: mobileColors.sub,
  selectors: { [`${stripDay}[aria-pressed="true"] &`]: { color: colors.primary500 } },
})
export const stripNum = style({ ...mobileType.numberM })
export const stripDots = style({ display: 'flex', gap: '2px', height: '6px' })
export const stripDot = style({ width: '6px', height: '6px', borderRadius: '999px', backgroundColor: tone })

export const card = style({
  ...column,
  gap: '12px',
  padding: '16px',
  borderRadius: '16px',
  backgroundColor: colors.white,
  boxShadow: mobileShadow.card,
})
export const cardAction = style({ ...center })

/* 일정 목록 */
export const list = style({ ...column, gap: '8px' })
export const item = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: '8px',
  padding: '12px 0',
  borderBottom: `1px solid ${mobileColors.divider}`,
})
export const itemMain = style({ display: 'flex', alignItems: 'flex-start', gap: '12px', flex: 1, minWidth: 0 })
export const check = style([
  mobileButtonReset,
  mobileFocus,
  hitArea('-10px'),
  {
    display: 'flex',
    alignItems: 'center',
    padding: '4px 0',
    flexShrink: 0,
    selectors: { [`${item}[data-done="true"] &`]: { opacity: 0.3 } },
  },
])
export const checkOff = style({
  display: 'block',
  width: '16px',
  height: '16px',
  border: `1.5px solid ${colors.gray200}`,
  borderRadius: '4px',
})
export const itemCopy = style([
  mobileButtonReset,
  mobileFocus,
  {
    ...column,
    flex: 1,
    gap: '4px',
    selectors: { [`${item}[data-done="true"] &`]: { opacity: 0.3 } },
  },
])
export const itemTitle = style({ ...mobileType.bodyMStrong, color: mobileColors.body })
export const itemMeta = style({ ...mobileType.caption, color: colors.gray500 })
export const itemNote = style({ ...mobileType.bodyM, color: mobileColors.sub, whiteSpace: 'pre-wrap' })

export const iconButton = style([
  mobileButtonReset,
  mobileFocus,
  hitArea('-10px -4px'),
  { ...center, width: '32px', height: '16px', flexShrink: 0, borderRadius: '8px' },
])
export const itemMore = style([
  iconButton,
  { selectors: { [`${item}[data-done="true"] &`]: { opacity: 0.3 } } },
])

export const menu = style({
  ...column,
  position: 'absolute',
  top: '36px',
  right: 0,
  zIndex: zIndex.tooltip,
  minWidth: '120px',
  padding: '4px',
  borderRadius: '12px',
  backgroundColor: colors.white,
  boxShadow: mobileShadow.raised,
  border: `1px solid ${mobileColors.divider}`,
  animation: `${fadeIn} 0.12s ease`,
})
export const menuItem = style([
  mobileButtonReset,
  {
    ...mobileType.bodyMStrong,
    padding: '10px 12px',
    borderRadius: '8px',
    color: mobileColors.body,
    selectors: {
      '&[data-tone="danger"]': { color: colors.error500 },
      '&:active, &:focus-visible': { backgroundColor: colors.gray50 },
    },
  },
])

export const empty = style({ ...mobileType.bodyM, margin: 0, padding: '12px 0', color: mobileColors.sub })
export const error = style({ ...mobileType.bodyM, margin: 0, color: colors.error500 })

/* 일정 전체 화면 */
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
export const appBar = style({
  ...row,
  gap: '4px',
  flexShrink: 0,
  height: 'calc(56px + env(safe-area-inset-top, 0px))',
  padding: 'env(safe-area-inset-top, 0px) 12px 0 8px',
  backgroundColor: mobileColors.page,
})
export const appBack = style([mobileButtonReset, mobileFocus, { ...center, width: '40px', height: '40px', borderRadius: '8px' }])
export const appTitle = style({ ...mobileType.titleCard, flex: 1, margin: 0 })
export const screenBody = style({
  ...column,
  flex: 1,
  minHeight: 0,
  gap: '24px',
  padding: '8px 0 calc(96px + env(safe-area-inset-bottom, 0px))',
  overflowY: 'auto',
  overscrollBehavior: 'contain',
})
export const calendarCard = style({
  ...column,
  flexShrink: 0,
  gap: '12px',
  padding: '20px',
  borderRadius: '16px',
  backgroundColor: colors.white,
})
export const todayButton = style([
  mobileButtonReset,
  mobileFocus,
  {
    ...center,
    ...mobileType.bodyMStrong,
    height: '32px',
    padding: '0 12px',
    flexShrink: 0,
    borderRadius: '8px',
    border: `1px solid ${mobileColors.border}`,
    backgroundColor: colors.white,
    color: mobileColors.title,
  },
])
export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
  gap: '12px 4px',
  justifyItems: 'center',
})
export const gridWeekday = style({
  ...mobileType.caption,
  color: mobileColors.sub,
  selectors: { '&:first-child': { color: colors.error500 } },
})
export const cell = style([
  mobileButtonReset,
  mobileFocus,
  {
    ...center,
    ...mobileType.bodyM,
    position: 'relative',
    width: '100%',
    maxWidth: '44px',
    height: '44px',
    borderRadius: '999px',
    color: mobileColors.title,
    selectors: {
      '&[data-sunday="true"]': { color: colors.error500 },
      '&[data-today="true"]': { backgroundColor: colors.primary50, color: colors.primary500 },
      '&[aria-pressed="true"]': { backgroundColor: colors.primary500, color: colors.white },
    },
  },
])
export const cellBlank = style({ height: '44px' })
export const cellDots = style({
  position: 'absolute',
  bottom: '6px',
  left: '50%',
  transform: 'translateX(-50%)',
  display: 'flex',
  gap: '2px',
})
export const cellDot = style({
  width: '4px',
  height: '4px',
  borderRadius: '999px',
  backgroundColor: tone,
  selectors: { [`${cell}[aria-pressed="true"] &`]: { backgroundColor: colors.white } },
})

export const agenda = style({ ...column, flexShrink: 0, gap: '12px', padding: '0 20px' })
export const agendaHead = style({ ...row, gap: '8px' })
export const agendaText = style({ ...column, flex: 1, gap: '4px' })
export const agendaTitle = style({ ...mobileType.titleSub, margin: 0 })
export const agendaSub = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.sub })

export const weekGroup = style({ ...column, gap: '4px' })
export const weekGroupHead = style([
  mobileButtonReset,
  mobileFocus,
  {
    ...row,
    ...mobileType.bodyMStrong,
    alignSelf: 'flex-start',
    gap: '8px',
    padding: '4px 8px',
    marginLeft: '-8px',
    borderRadius: '8px',
    color: mobileColors.title,
    selectors: {
      '&[data-sunday="true"]': { color: colors.error500 },
      '&[data-today="true"]': { backgroundColor: colors.primary50, color: colors.primary500 },
    },
  },
])
export const weekGroupEmpty = style({ ...mobileType.bodyM, margin: 0, padding: '4px 0 12px', color: mobileColors.disabled, borderBottom: `1px solid ${mobileColors.divider}` })

export const bar = style({
  position: 'absolute',
  left: 0,
  right: 0,
  bottom: 'calc(16px + env(safe-area-inset-bottom, 0px))',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '0 16px',
  pointerEvents: 'none',
})
const barCircle: StyleRule = {
  ...center,
  width: '64px',
  height: '64px',
  flexShrink: 0,
  borderRadius: '32px',
  pointerEvents: 'auto',
}
export const barBack = style([mobileButtonReset, mobileFocus, barCircle, mobileGlass])
export const barAdd = style([
  mobileButtonReset,
  mobileFocus,
  barCircle,
  {
    backgroundColor: mobileColors.glassBrand,
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    boxShadow: mobileShadow.raised,
  },
])
export const barPill = style({
  ...mobileGlass,
  ...row,
  flex: 1,
  height: '64px',
  padding: '0 6px',
  borderRadius: '32px',
  pointerEvents: 'auto',
})
export const barTab = style([
  mobileButtonReset,
  mobileFocus,
  {
    ...center,
    ...mobileType.bodyL,
    flex: '1 0 0',
    minWidth: 0,
    height: '52px',
    borderRadius: '26px',
    color: mobileColors.title,
    selectors: {
      '&[aria-selected="true"]': { backgroundColor: colors.primary50, color: colors.primary500, fontWeight: 700 },
    },
  },
])

/* 일정 상세 */
export const detailHead = style({ ...column, gap: '4px' })
export const detailTitleRow = style({ ...row, gap: '8px' })
export const detailDot = style({ width: '10px', height: '10px', flexShrink: 0, borderRadius: '999px', backgroundColor: tone })
export const detailTitle = style({ ...mobileType.bodyLStrong, margin: 0 })
export const detailRows = style({ ...column, gap: '12px', paddingTop: '16px', borderTop: `1px solid ${mobileColors.divider}` })
export const detailRow = style({ display: 'flex', gap: '12px' })
export const detailLabel = style({ ...mobileType.bodyMStrong, width: '40px', flexShrink: 0, color: mobileColors.sub })
export const detailValue = style({ ...mobileType.bodyM, flex: 1, minWidth: 0, margin: 0, whiteSpace: 'pre-wrap' })

/* 일정 추가·수정 */
export const fieldRow = style({ display: 'flex', flexWrap: 'wrap', gap: '16px 20px', flexShrink: 0 })
export const field = style({ ...column, gap: '8px', flexShrink: 0 })
export const fieldHalf = style([field, { flex: '1 1 150px' }])
export const label = style({ ...mobileType.bodyMStrong, color: mobileColors.body, flexShrink: 0 })
export const dateButton = style({
  selectors: {
    '&&': {
      ...mobileType.bodyM,
      display: 'block',
      width: '100%',
      height: '44px',
      padding: '0 16px',
      border: `1px solid ${mobileColors.border}`,
      borderRadius: '8px',
      backgroundColor: colors.white,
      color: mobileColors.title,
      textAlign: 'left',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
    },
  },
})
export const swatches = style({ ...row, gap: '8px' })
export const swatch = style([
  mobileButtonReset,
  mobileFocus,
  {
    ...center,
    width: '22px',
    height: '22px',
    flexShrink: 0,
    borderRadius: '999px',
    border: '1.5px solid transparent',
    '::before': { content: '""', width: '14px', height: '14px', borderRadius: '999px', backgroundColor: tone },
    selectors: { '&[aria-checked="true"]': { borderColor: tone } },
  },
])
export const textarea = style({
  ...mobileType.bodyM,
  width: '100%',
  height: '120px',
  padding: '12px 16px',
  border: `1px solid ${mobileColors.border}`,
  borderRadius: '8px',
  backgroundColor: colors.white,
  color: mobileColors.title,
  resize: 'none',
  outline: 'none',
  '::placeholder': { color: mobileColors.placeholder },
  ':focus': { borderColor: colors.primary500 },
})
export const targetHead = style({ ...row, gap: '8px' })
export const targetSummary = style({ ...mobileType.caption, ...truncateRules, color: mobileColors.sub })
export const tabs = style({ display: 'flex', gap: '24px' })
export const tab = style([
  mobileButtonReset,
  mobileFocus,
  {
    ...center,
    ...mobileType.tab,
    height: '44px',
    padding: '0 4px',
    borderBottom: '2px solid transparent',
    color: mobileColors.sub,
    selectors: {
      '&[aria-selected="true"]': { borderBottomColor: colors.primary500, color: colors.primary500, fontWeight: 700 },
    },
  },
])
export const search = style({
  ...row,
  gap: '8px',
  height: '40px',
  padding: '0 12px',
  border: `1px solid ${mobileColors.border}`,
  borderRadius: '8px',
  backgroundColor: colors.white,
  ':focus-within': { borderColor: colors.primary500 },
})
export const searchInput = style({
  ...mobileType.bodyM,
  flex: 1,
  minWidth: 0,
  height: '100%',
  border: 'none',
  outline: 'none',
  background: 'none',
  color: mobileColors.title,
  '::placeholder': { color: mobileColors.placeholder },
})
export const targets = style({
  ...column,
  gap: '12px',
  height: '116px',
  overflowY: 'auto',
  scrollbarWidth: 'none',
  '::-webkit-scrollbar': { display: 'none' },
})
export const target = style([
  mobileButtonReset,
  { ...row, gap: '12px', width: '100%', padding: '0 4px', flexShrink: 0, borderRadius: '8px' },
])
export const box = style({
  ...center,
  width: '20px',
  height: '20px',
  flexShrink: 0,
  borderRadius: '4px',
  border: `1px solid ${mobileColors.borderStrong}`,
  backgroundColor: colors.white,
  selectors: {
    [`${target}[aria-pressed="true"] &`]: { borderColor: colors.primary500, backgroundColor: colors.primary500 },
  },
})
export const targetName = style({ ...mobileType.bodyMStrong, ...truncateRules, maxWidth: '40%', flexShrink: 0, color: mobileColors.title })
export const targetClassName = style([targetName, { maxWidth: 'none', flex: 1 }])
export const targetMeta = style({ ...mobileType.bodyM, ...truncateRules, flex: 1, color: mobileColors.sub })
export const targetSide = style({ ...mobileType.bodyM, ...truncateRules, maxWidth: '35%', flexShrink: 0, color: mobileColors.sub })
export const targetEmpty = style({ ...mobileType.bodyM, margin: 0, padding: '4px', color: mobileColors.placeholder })
