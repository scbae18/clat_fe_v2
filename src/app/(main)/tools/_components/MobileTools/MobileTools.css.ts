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
  mobileGlass,
  mobileHitArea,
  mobileRow as row,
  mobileShadow,
  mobileType,
} from '@/styles/tokens/mobile'

const btn: StyleRule[] = [mobileButtonReset, mobileFocus]
const narrow = 'screen and (max-width: 359px)'
const safeBottom = 'env(safe-area-inset-bottom, 0px)'

export const screen = style({})
globalStyle(`${screen} > header[data-back="true"]`, { paddingRight: '20px' })
globalStyle(`${screen} > header > button[aria-label="프로필 메뉴"]`, { backgroundColor: colors.primary100 })
globalStyle(`${screen} > header > h1`, { '@media': { [narrow]: { fontSize: '18px' } } })

export const body = style({
  ...column,
  flex: 1,
  gap: '24px',
  padding: `8px 0 calc(150px + ${safeBottom})`,
  selectors: { '&[data-touring="true"]': { paddingBottom: `calc(260px + ${safeBottom})` } },
})
globalStyle(`${body} > *`, { flexShrink: 0 })
/* 튜토리얼 대상이 상단 바와 하단 버튼에 가리지 않고, 아래에 안내창 자리가 남게 한다. */
globalStyle(`${body} [data-tour]`, { scrollMarginTop: '72px', scrollMarginBottom: '240px' })

export const inset = style({ ...column, gap: '12px', padding: '0 20px' })
export const lead = style({ ...mobileType.bodyM, margin: 0, padding: '0 20px', color: mobileColors.sub, whiteSpace: 'pre-line' })
export const stack = style({ ...column, gap: '12px' })

export const panel = style({
  ...column,
  gap: '12px',
  padding: '24px',
  backgroundColor: colors.white,
  '@media': { [narrow]: { padding: '20px 16px' } },
  selectors: {
    '&[data-gap="md"]': { gap: '16px', padding: '24px 20px' },
    '&[data-gap="lg"]': { gap: '20px' },
    '&[data-locked="true"]': { opacity: 0.5 },
  },
})
export const head = style({ ...row, flexWrap: 'wrap', gap: '4px 8px' })
export const heading = style({
  ...mobileType.titleSub,
  margin: 0,
  color: mobileColors.title,
  selectors: { '&[data-size="sm"]': { ...mobileType.bodyLStrong } },
})
export const hint = style({ ...mobileType.caption, margin: 0, color: mobileColors.sub })
export const desc = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.sub })
export const headCopy = style({ ...column, gap: '4px' })

export const group = style({ ...column, gap: '8px' })
export const label = style({ ...mobileType.bodyMStrong, margin: 0, color: mobileColors.body })
export const chips = style({ ...row, flexWrap: 'wrap', gap: '8px' })
globalStyle(`${chips} > button[data-size="lg"]`, { padding: '0 16px' })
globalStyle(`${chips} > button[data-size="lg"][aria-pressed="true"]`, { padding: '0 15.5px' })
globalStyle(`${panel}[data-locked="true"] button:disabled`, { opacity: 1 })

export const box = style({
  ...column,
  gap: '8px',
  padding: '16px',
  borderRadius: '8px',
  backgroundColor: colors.gray50,
})
export const boxTitle = style({ ...mobileType.captionStrong, margin: 0, color: mobileColors.sub })
export const boxText = style({
  ...mobileType.bodyM,
  margin: 0,
  color: mobileColors.body,
  whiteSpace: 'pre-line',
  selectors: { '&[data-muted="true"]': { color: mobileColors.placeholder } },
})

export const input = style({
  ...mobileType.bodyM,
  width: '100%',
  minWidth: 0,
  height: '44px',
  padding: '0 16px',
  borderRadius: '8px',
  border: `1px solid ${mobileColors.border}`,
  outline: 'none',
  backgroundColor: colors.white,
  color: mobileColors.title,
  fontFamily: 'inherit',
  '::placeholder': { color: mobileColors.placeholder },
  selectors: {
    '&:focus': { borderColor: colors.primary500 },
    '&:disabled': { backgroundColor: colors.gray50 },
  },
})
export const textarea = style([input, { height: 'auto', minHeight: '96px', padding: '12px 16px', resize: 'none' }])
export const count = style({ ...mobileType.caption, alignSelf: 'flex-end', color: mobileColors.sub })

export const tabs = style({
  display: 'flex',
  gap: '8px',
  padding: '0 20px',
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
  },
])

export const info = style({
  ...column,
  ...mobileType.caption,
  gap: '4px',
  padding: '16px',
  borderRadius: '8px',
  backgroundColor: colors.gray50,
  color: mobileColors.body,
  selectors: { '&[data-muted="true"]': { color: mobileColors.sub } },
})
globalStyle(`${info} > p`, { margin: 0 })
export const infoLink = style([
  mobileFocus,
  mobileHitArea('-4px -8px -12px'),
  {
    ...row,
    ...mobileType.captionStrong,
    alignSelf: 'flex-start',
    gap: '4px',
    color: colors.primary500,
    textDecoration: 'none',
  },
])

export const fade = style({
  position: 'fixed',
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: zIndex.footer,
  height: `calc(104px + ${safeBottom})`,
  background: `linear-gradient(to bottom, ${mobileColors.page}00, ${mobileColors.page})`,
  pointerEvents: 'none',
})
export const actions = style({
  ...row,
  position: 'fixed',
  left: '16px',
  right: '16px',
  bottom: `calc(16px + ${safeBottom})`,
  zIndex: zIndex.footer,
  gap: '8px',
  height: '64px',
  padding: '0 7px',
  borderRadius: '999px',
  border: `1px solid ${mobileColors.glassBorder}`,
  backgroundColor: mobileColors.glassPanel,
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  boxShadow: mobileShadow.raised,
})
globalStyle(`${actions} > button`, {
  '@media': { 'screen and (max-width: 374px)': { padding: '0 14px', fontSize: '14px' } },
})

/* 끌어서 순서를 바꾸는 줄 */
export const item = style({
  ...row,
  position: 'relative',
  gap: '12px',
  padding: '12px 16px',
  borderRadius: '8px',
  border: `1px solid ${mobileColors.border}`,
  backgroundColor: colors.white,
  '@media': { [narrow]: { gap: '8px', padding: '12px' } },
  selectors: {
    '&[data-fixed="true"]': { borderColor: colors.gray50, backgroundColor: colors.gray50 },
    '&[data-dragging="true"]': { zIndex: 2, boxShadow: mobileShadow.raised },
  },
})
export const itemCopy = style({ ...column, flex: 1, gap: '4px' })
export const itemName = style({ ...mobileType.bodyMStrong, color: mobileColors.title })
export const itemDesc = style({ ...mobileType.caption, color: mobileColors.sub })
export const itemFixed = style({ ...mobileType.captionStrong, flexShrink: 0, color: mobileColors.sub })
export const ellipsis = style({ ...truncateRules })
export const grip = style([
  ...btn,
  {
    ...center,
    width: '32px',
    height: '40px',
    margin: '-8px -12px -8px -4px',
    flexShrink: 0,
    borderRadius: '8px',
    cursor: 'grab',
    touchAction: 'none',
    selectors: { '&:disabled': { opacity: 0.4, cursor: 'not-allowed' } },
  },
])

/* 카카오 미리보기 */
export const kakao = style({
  ...column,
  gap: '16px',
  padding: '24px 20px',
  backgroundColor: mobileColors.kakaoBg,
  selectors: { '&[data-fill="true"]': { flex: 1, paddingBottom: `calc(160px + ${safeBottom})` } },
})
export const fill = style({ ...column, flexGrow: 1, gap: '12px' })
globalStyle(`${body}:has(${fill})`, { paddingBottom: 0 })
globalStyle(`${screen}:has(${fill}) > [data-fade]`, { display: 'none' })
export const arrive = style({ ...mobileType.bodyM, padding: '12px 16px', backgroundColor: mobileColors.kakaoYellow, color: mobileColors.title })
export const bubbleBody = style({ ...column, gap: '24px', padding: '16px 16px 20px' })
export const filled = style({ color: colors.primary500 })

/* 하단 수업 도구 메뉴 */
export const nav = style({
  ...row,
  position: 'fixed',
  left: 0,
  right: 0,
  bottom: `calc(16px + ${safeBottom})`,
  zIndex: zIndex.bottomNav,
  gap: '8px',
  padding: '0 16px',
  pointerEvents: 'none',
  '@media': { [narrow]: { gap: '6px', padding: '0 8px' } },
})
export const navBack = style([
  ...btn,
  mobileGlass,
  {
    ...center,
    width: '64px',
    height: '64px',
    flexShrink: 0,
    borderRadius: '32px',
    pointerEvents: 'auto',
    '@media': { [narrow]: { width: '52px', height: '64px' } },
  },
])
export const navPill = style({
  ...mobileGlass,
  ...row,
  flex: 1,
  height: '64px',
  padding: '0 4px',
  borderRadius: '32px',
  pointerEvents: 'auto',
})
export const navItem = style([
  ...btn,
  {
    ...center,
    flex: '1 0 0',
    minWidth: 0,
    flexDirection: 'column',
    gap: '4px',
    height: '52px',
    borderRadius: '26px',
    color: mobileColors.title,
    fontSize: '10px',
    lineHeight: '14px',
    fontWeight: 500,
    letterSpacing: '-0.04em',
    whiteSpace: 'nowrap',
    selectors: {
      '&[aria-current="page"]': { fontWeight: 700, backgroundColor: colors.primary50, color: colors.primary500 },
    },
  },
])
export const navIcon = style({ ...center, width: '24px', height: '24px' })
