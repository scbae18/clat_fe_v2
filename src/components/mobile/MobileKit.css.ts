import { globalStyle, style, styleVariants, type StyleRule } from '@vanilla-extract/css'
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
const disabled: StyleRule = {
  selectors: { '&:disabled': { opacity: 0.45, cursor: 'not-allowed' } },
}

export const page = style({
  ...column,
  minHeight: '100dvh',
  color: mobileColors.title,
  wordBreak: 'keep-all',
  overflowWrap: 'break-word',
})

export const appBar = style({
  ...row,
  position: 'sticky',
  top: 0,
  zIndex: zIndex.footer,
  gap: '4px',
  flexShrink: 0,
  height: 'calc(56px + env(safe-area-inset-top, 0px))',
  padding: 'env(safe-area-inset-top, 0px) 20px 0',
  backgroundColor: mobileColors.page,
  selectors: {
    '&[data-back="true"]': { paddingLeft: '8px', paddingRight: '12px' },
    // 출결 중 표시가 아래 버튼을 가리지 않게 자리를 비운다.
    '[data-attendance-bar="true"] &': {
      height: 'calc(96px + env(safe-area-inset-top, 0px))',
      paddingBottom: '40px',
    },
  },
})
export const appBack = style([...btn, { ...center, width: '40px', height: '40px', flexShrink: 0, borderRadius: '8px' }])
export const appTitle = style({ ...mobileType.titleCard, ...truncateRules, flex: 1, margin: 0, color: mobileColors.title })

export const smallButtonBase = style([
  ...btn,
  disabled,
  {
    ...center,
    ...mobileType.bodyMStrong,
    display: 'inline-flex',
    gap: '8px',
    height: '36px',
    padding: '0 16px',
    flexShrink: 0,
    borderRadius: '8px',
    whiteSpace: 'nowrap',
    textAlign: 'center',
    selectors: { '&[data-full="true"]': { width: '100%' } },
  },
])
export const smallButton = styleVariants({
  primary: {
    backgroundColor: colors.primary500,
    color: colors.white,
    selectors: { '&:active': { backgroundImage: buttonStateOverlay.black18 } },
  },
  soft: {
    backgroundColor: colors.primary50,
    color: colors.primary500,
    selectors: { '&:active': { backgroundImage: buttonStateOverlay.primary12 } },
  },
  gray: {
    backgroundColor: colors.gray50,
    color: mobileColors.body,
    selectors: { '&:active': { backgroundImage: buttonStateOverlay.gray12 } },
  },
  danger: {
    backgroundColor: colors.error500,
    color: colors.white,
    selectors: { '&:active': { backgroundImage: buttonStateOverlay.black18 } },
  },
  outline: {
    backgroundColor: colors.white,
    border: `1px solid ${mobileColors.border}`,
    color: mobileColors.title,
    selectors: { '&:active': { backgroundImage: buttonStateOverlay.gray12 } },
  },
})

export const textButton = style([
  ...btn,
  disabled,
  {
    ...center,
    ...mobileType.bodyMStrong,
    display: 'inline-flex',
    gap: '4px',
    minHeight: '32px',
    flexShrink: 0,
    borderRadius: '8px',
    color: colors.primary500,
    whiteSpace: 'nowrap',
    selectors: { '&[data-tone="muted"]': { color: mobileColors.sub } },
  },
])

export const iconButton = style([
  ...btn,
  mobileHitArea('-8px'),
  { ...center, width: '28px', height: '28px', flexShrink: 0, borderRadius: '8px' },
])

export const chip = style([
  ...btn,
  disabled,
  {
    ...center,
    ...mobileType.bodyM,
    display: 'inline-flex',
    gap: '4px',
    height: '32px',
    padding: '0 12px',
    flexShrink: 0,
    borderRadius: '8px',
    border: `1px solid ${mobileColors.border}`,
    backgroundColor: colors.white,
    color: mobileColors.body,
    whiteSpace: 'nowrap',
    selectors: {
      '&[data-size="lg"]': { height: '36px' },
      '&[aria-pressed="true"]': {
        fontWeight: 700,
        padding: '0 11.5px',
        border: `1.5px solid ${colors.primary500}`,
        backgroundColor: colors.primary50,
        color: colors.primary500,
      },
      '&[aria-pressed="true"][data-tone="success"]': {
        borderColor: colors.success500,
        backgroundColor: colors.success50,
        color: colors.success500,
      },
      '&[aria-pressed="true"][data-tone="warning"]': {
        borderColor: colors.warning500,
        backgroundColor: colors.warning50,
        color: colors.warning500,
      },
      '&[aria-pressed="true"][data-tone="error"]': {
        borderColor: colors.error500,
        backgroundColor: colors.error50,
        color: colors.error500,
      },
    },
  },
])
export const chips = style({ ...row, flexWrap: 'wrap', gap: '8px' })

export const badge = style({
  ...center,
  ...mobileType.captionStrong,
  display: 'inline-flex',
  gap: '4px',
  height: '24px',
  padding: '0 8px',
  flexShrink: 0,
  borderRadius: '999px',
  whiteSpace: 'nowrap',
  backgroundColor: colors.gray50,
  color: mobileColors.sub,
  selectors: {
    '&[data-tone="success"]': { backgroundColor: colors.success50, color: colors.success500 },
    '&[data-tone="brand"]': { backgroundColor: colors.primary50, color: colors.primary500 },
    '&[data-tone="warning"]': { backgroundColor: colors.warning50, color: colors.warning500 },
    '&[data-tone="error"]': { backgroundColor: colors.error50, color: colors.error500 },
  },
})

export const search = style({
  ...row,
  gap: '8px',
  width: '100%',
  height: '40px',
  flexShrink: 0,
  padding: '0 12px',
  borderRadius: '8px',
  border: `1px solid ${mobileColors.border}`,
  backgroundColor: colors.white,
  selectors: { '&:focus-within': { borderColor: colors.primary500 } },
})
export const searchInput = style({
  ...mobileType.bodyM,
  flex: 1,
  minWidth: 0,
  height: '100%',
  padding: 0,
  border: 'none',
  outline: 'none',
  background: 'none',
  color: mobileColors.title,
  fontFamily: 'inherit',
  '::placeholder': { color: mobileColors.placeholder },
})

export const check = style({
  ...center,
  width: '20px',
  height: '20px',
  flexShrink: 0,
  borderRadius: '4px',
  border: `1px solid ${mobileColors.borderStrong}`,
  backgroundColor: colors.white,
  selectors: {
    '&[data-on="true"]': { border: 'none', backgroundColor: colors.primary500 },
    '&[data-size="16"]': { width: '16px', height: '16px' },
    '&[data-size="16"][data-on="false"]': { border: `1.5px solid ${colors.gray200}` },
  },
})

export const radio = style({
  width: '20px',
  height: '20px',
  flexShrink: 0,
  borderRadius: '999px',
  border: `1.5px solid ${colors.gray300}`,
  backgroundColor: colors.white,
  selectors: { '&[data-on="true"]': { border: `6px solid ${colors.primary500}` } },
})

export const optionList = style({ ...column, gap: '8px' })
export const option = style([
  ...btn,
  disabled,
  {
    ...row,
    gap: '12px',
    width: '100%',
    minHeight: '50px',
    padding: '12px 16px',
    flexShrink: 0,
    borderRadius: '8px',
    border: `1px solid ${mobileColors.border}`,
    backgroundColor: colors.white,
    selectors: {
      '&[aria-checked="true"]': {
        padding: '11.5px 15.5px',
        border: `1.5px solid ${colors.primary500}`,
        backgroundColor: colors.primary50,
      },
    },
  },
])
export const optionName = style({
  ...mobileType.bodyLStrong,
  ...truncateRules,
  flexShrink: 1,
  color: mobileColors.title,
  selectors: { [`${option}[aria-checked="true"] &`]: { color: colors.primary500 } },
})

export const checkList = style({ ...column, gap: '4px' })
export const checkRow = style([
  ...btn,
  disabled,
  {
    ...row,
    gap: '12px',
    width: '100%',
    padding: '16px',
    flexShrink: 0,
    borderRadius: '4px',
    selectors: { '&[aria-checked="true"]': { backgroundColor: colors.primary50 } },
  },
])
export const checkName = style({ ...mobileType.bodyMStrong, ...truncateRules, maxWidth: '45%', flexShrink: 0, color: mobileColors.title })
export const checkMeta = style({ ...mobileType.bodyM, ...truncateRules, flex: 1, color: mobileColors.sub })

export const meta = style({ ...row, ...mobileType.bodyM, gap: '8px', color: mobileColors.sub })
export const metaItem = style({ ...truncateRules })
export const metaBar = style({ width: '1.5px', height: '12px', flexShrink: 0, backgroundColor: colors.gray600 })

export const progress = style({
  display: 'block',
  width: '100%',
  height: '8px',
  overflow: 'hidden',
  borderRadius: '999px',
  backgroundColor: colors.gray50,
  color: colors.primary500,
  selectors: {
    '&[data-tone="success"]': { color: colors.success500 },
    '&[data-size="lg"]': { height: '12px', flex: 1, minWidth: 0 },
  },
})
export const progressFill = style({ display: 'block', height: '100%' })

export const notice = style({
  ...column,
  ...mobileType.bodyM,
  gap: '4px',
  padding: '16px',
  flexShrink: 0,
  borderRadius: '8px',
  backgroundColor: colors.error50,
  color: mobileColors.body,
  selectors: {
    '&[data-tone="warning"]': { backgroundColor: colors.warning50 },
    '&[data-tone="brand"]': { backgroundColor: colors.primary50 },
    '&[data-tone="gray"]': { backgroundColor: colors.gray50 },
  },
})
export const noticeTitle = style({
  ...mobileType.bodyMStrong,
  margin: 0,
  color: colors.error500,
  selectors: {
    [`${notice}[data-tone="warning"] &`]: { color: colors.warning500 },
    [`${notice}[data-tone="brand"] &`]: { color: colors.primary500 },
    [`${notice}[data-tone="gray"] &`]: { color: mobileColors.title },
  },
})
export const noticeText = style({ margin: 0, whiteSpace: 'pre-line' })

export const field = style({ ...column, gap: '4px', flexShrink: 0 })
export const fieldLabel = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.title })
export const groupLabel = style({ ...mobileType.bodyMStrong, margin: 0, color: mobileColors.body })
export const input = style({
  ...mobileType.bodyM,
  width: '100%',
  minWidth: 0,
  height: '50px',
  padding: '0 12px',
  borderRadius: '8px',
  border: `1px solid ${mobileColors.border}`,
  outline: 'none',
  backgroundColor: colors.white,
  color: mobileColors.title,
  fontFamily: 'inherit',
  '::placeholder': { color: mobileColors.placeholder, fontWeight: 500 },
  selectors: {
    '&:focus': { borderColor: colors.primary500 },
    '&[data-strong="true"]': { fontWeight: 700, color: mobileColors.body },
    '&[data-size="sm"]': { height: '40px' },
  },
})
export const textarea = style([input, { height: 'auto', minHeight: '96px', padding: '14px 12px', resize: 'none' }])

export const menuList = style({ ...column })
export const menuItem = style([
  ...btn,
  disabled,
  {
    ...row,
    ...mobileType.bodyL,
    gap: '12px',
    minHeight: '52px',
    padding: '0 4px',
    color: mobileColors.title,
    selectors: {
      '& + &': { borderTop: `1px solid ${mobileColors.divider}` },
      '&[data-tone="danger"]': { color: colors.error500 },
    },
  },
])

export const empty = style({ ...mobileType.bodyM, margin: 0, padding: '24px 0', textAlign: 'center', color: mobileColors.sub, whiteSpace: 'pre-line' })
export const error = style({ ...mobileType.caption, margin: 0, color: colors.error500 })

export const glassPanel = style({
  ...row,
  gap: '8px',
  width: '100%',
  padding: '6px',
  borderRadius: '32px',
  border: `1px solid ${mobileColors.glassBorder}`,
  backgroundColor: mobileColors.glassPanel,
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  boxShadow: mobileShadow.raised,
})
export const pillButton = style([
  ...btn,
  {
    ...center,
    ...mobileType.bodyLStrong,
    height: '48px',
    padding: '0 20px',
    flexShrink: 0,
    borderRadius: '999px',
    backgroundColor: colors.gray50,
    color: mobileColors.body,
    whiteSpace: 'nowrap',
    selectors: {
      '&[data-tone="primary"]': { flex: '1 1 0', minWidth: 0, backgroundColor: colors.primary500, color: colors.white },
      '&:disabled': { backgroundColor: colors.disabledBg, color: colors.gray300, cursor: 'not-allowed' },
    },
  },
])
globalStyle(`${glassPanel} > ${pillButton}:only-child`, { flex: 1 })

export const cardGrid = style({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px' })
export const choiceCard = style([
  ...btn,
  {
    ...column,
    gap: '8px',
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
export const choiceTitle = style({
  ...mobileType.bodyLStrong,
  color: mobileColors.title,
  selectors: { [`${choiceCard}[aria-checked="true"] &`]: { color: colors.primary500 } },
})
export const choiceText = style({ ...mobileType.caption, color: mobileColors.sub })
export const group = style({ ...column, gap: '8px', flexShrink: 0 })
export const grow = style({ display: 'grid', width: '100%', minWidth: 0 })
export const growMirror = style({
  gridArea: '1 / 1',
  visibility: 'hidden',
  whiteSpace: 'pre-wrap',
  overflowWrap: 'break-word',
  minHeight: '1lh',
})
export const growInput = style({
  gridArea: '1 / 1',
  width: '100%',
  minWidth: 0,
  margin: 0,
  padding: 0,
  border: 'none',
  outline: 'none',
  resize: 'none',
  overflow: 'hidden',
  background: 'none',
  font: 'inherit',
  letterSpacing: 'inherit',
  color: 'inherit',
  '::placeholder': { color: mobileColors.placeholder },
})
export const compactButton = style({ selectors: { '&&': { height: '32px', padding: '0 12px' } } })

export const toggle = style([
  ...btn,
  mobileHitArea('-10px -6px'),
  {
    display: 'flex',
    alignItems: 'center',
    width: '40px',
    height: '24px',
    padding: '4px',
    flexShrink: 0,
    borderRadius: '999px',
    backgroundColor: colors.disabledBg,
    transition: 'background-color 0.15s ease',
    selectors: {
      '&[aria-checked="true"]': { backgroundColor: colors.primary500 },
      '&:disabled': { cursor: 'not-allowed', opacity: 0.6 },
    },
  },
])
export const toggleKnob = style({
  width: '16px',
  height: '16px',
  borderRadius: '999px',
  backgroundColor: colors.white,
  transition: 'transform 0.15s ease',
  selectors: { [`${toggle}[aria-checked="true"] &`]: { transform: 'translateX(16px)' } },
})