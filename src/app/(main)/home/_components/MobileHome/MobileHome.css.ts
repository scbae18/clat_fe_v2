import { keyframes, style, styleVariants, type StyleRule } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { truncateRules } from '@/styles/tokens/textOverflow'
import {
  mobileButtonReset,
  mobileColors,
  mobileFocus,
  mobileShadow,
  mobileType,
} from '@/styles/tokens/mobile'

const card: StyleRule = {
  backgroundColor: mobileColors.surface,
  borderRadius: '16px',
  boxShadow: mobileShadow.card,
}

const column: StyleRule = { display: 'flex', flexDirection: 'column', minWidth: 0 }

const pulse = keyframes({ '0%, 100%': { opacity: 1 }, '50%': { opacity: 0.55 } })
const rise = keyframes({ from: { opacity: 0, transform: 'translateY(6px)' }, to: { opacity: 1, transform: 'none' } })

/* 피그마의 위 48px 중 상태 표시줄 몫을 덜어 낸다. */
export const page = style({
  ...column,
  position: 'relative',
  isolation: 'isolate',
  overflowX: 'clip',
  paddingTop: 'calc(12px + env(safe-area-inset-top, 0px))',
  color: mobileColors.title,
  wordBreak: 'keep-all',
  overflowWrap: 'break-word',
})

export const glow = style({
  position: 'absolute',
  zIndex: -1,
  top: 'calc(-331px + env(safe-area-inset-top, 0px))',
  left: '50%',
  width: '686px',
  height: '686px',
  maxWidth: 'none',
  transform: 'translateX(-50%)',
  pointerEvents: 'none',
  userSelect: 'none',
})

export const hero = style({ ...column, gap: '4px', padding: '0 20px' })
export const heroBar = style({ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' })
export const greeting = style({ ...column, gap: '8px', padding: '8px 0' })
export const heroDate = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.sub })
export const heroTitle = style({ ...mobileType.titleSection, margin: 0, color: mobileColors.title })
export const heroCount = style({ color: colors.primary500, whiteSpace: 'nowrap' })

export const body = style({ ...column, gap: '40px', padding: '8px 20px 0' })
export const stack = style({ ...column, gap: '32px' })

export const quick = style({ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' })
export const quickItem = style([
  mobileFocus,
  {
    ...mobileType.captionStrong,
    width: '66px',
    padding: '8px 0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    color: mobileColors.body,
    whiteSpace: 'nowrap',
    borderRadius: '16px',
    selectors: { '&:active': { opacity: 0.7 } },
  },
])
export const quickTile = style({
  width: '60px',
  height: '60px',
  borderRadius: '20px',
  backgroundColor: mobileColors.surfaceSoft,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})

/* 공통 */
export const section = style({ ...column, gap: '12px' })
export const head = style({ display: 'flex', alignItems: 'center', gap: '8px' })
export const headInset = style([head, { padding: '0 4px' }])
export const headText = style({ ...column, flex: 1, gap: '4px' })
export const titleRow = style({ display: 'flex', flex: 1, minWidth: 0, alignItems: 'center', gap: '8px' })
export const title = style({ ...mobileType.titleSub, margin: 0, color: mobileColors.title })
export const titleBrand = style([title, { color: colors.primary500 }])
export const count = style({ ...mobileType.titleSub, color: colors.primary500 })
export const sub = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.sub })

export const textAction = style([
  mobileButtonReset,
  mobileFocus,
  {
    ...mobileType.bodyMStrong,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '4px',
    height: '32px',
    flexShrink: 0,
    borderRadius: '8px',
    color: colors.primary500,
    whiteSpace: 'nowrap',
    selectors: {
      '&[data-tone="muted"]': { color: mobileColors.disabled },
      '&:active': { opacity: 0.7 },
    },
  },
])

export const flip = style({ transform: 'rotate(180deg)' })

export const notice = style({
  ...card,
  ...mobileType.bodyM,
  margin: 0,
  padding: '20px 16px',
  color: mobileColors.sub,
})

export const srOnly = style({
  position: 'absolute',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
})

/* 그림자가 잘리지 않게 위아래 여백을 두고 그만큼 되돌린다. */
export const scroller = style({
  display: 'flex',
  alignItems: 'stretch',
  gap: '12px',
  margin: '-4px -20px -16px',
  padding: '4px 20px 16px',
  overflowX: 'auto',
  overscrollBehaviorX: 'contain',
  scrollPadding: '0 20px',
  scrollbarWidth: 'none',
  '::-webkit-scrollbar': { display: 'none' },
})

/* AI 추천 */
export const pick = style({
  ...column,
  flex: '0 0 150px',
  width: '150px',
  minHeight: '184px',
  justifyContent: 'space-between',
  gap: '12px',
  padding: '20px',
  borderRadius: '24px',
  boxShadow: mobileShadow.card,
  overflow: 'hidden',
  animation: `${rise} 0.24s ease`,
  color: mobileColors.title,
})

export const pickTone = styleVariants({
  brand: { backgroundColor: colors.primary500, color: colors.white },
  blue: { backgroundColor: colors.primary100 },
  green: { backgroundColor: colors.success50 },
  yellow: { backgroundColor: colors.warning50 },
  gray: { backgroundColor: colors.gray50 },
})

export const pickSkeleton = style([
  pick,
  { backgroundColor: colors.gray50, boxShadow: 'none', animation: `${pulse} 1.2s ease-in-out infinite` },
])

export const pickTop = style({ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 })
export const pickSubject = style({
  ...mobileType.captionStrong,
  minWidth: 0,
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 2,
  overflow: 'hidden',
  color: colors.primary500,
  selectors: {
    [`${pickTone.brand} &`]: { color: colors.white },
    [`${pickTone.yellow} &, ${pickTone.gray} &`]: { color: mobileColors.sub },
  },
})
export const pickChip = style({
  ...mobileType.captionStrong,
  flexShrink: 0,
  padding: '4px 8px',
  borderRadius: '999px',
  backgroundColor: colors.white,
  color: mobileColors.sub,
  whiteSpace: 'nowrap',
  selectors: {
    [`${pickTone.brand} &, ${pickTone.blue} &`]: { color: colors.primary500 },
  },
})
export const pickText = style({ ...column, gap: '4px' })
export const pickTitle = style({ ...mobileType.titleSub })
export const pickBody = style({
  ...mobileType.bodyM,
  color: mobileColors.body,
  selectors: { [`${pickTone.brand} &`]: { color: colors.white } },
})

/* 관심이 필요한 학생 */
export const person = style({ ...card, display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '16px' })
export const personAvatar = style({
  ...mobileType.captionStrong,
  width: '32px',
  height: '32px',
  flexShrink: 0,
  borderRadius: '999px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: colors.primary100,
  color: colors.primary500,
})
export const personBody = style({ ...column, flex: 1, gap: '4px' })
export const personHead = style({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 8px' })
export const personName = style({ ...mobileType.bodyMStrong, color: mobileColors.title })
export const personClass = style({ ...mobileType.bodyM, color: mobileColors.sub })
export const personToday = style({
  ...mobileType.captionStrong,
  padding: '2px 6px',
  borderRadius: '4px',
  backgroundColor: colors.primary50,
  color: colors.primary500,
})
export const personReason = style({ ...mobileType.bodyL, margin: 0, color: mobileColors.title })
export const personDetail = style({ ...mobileType.caption, margin: 0, color: mobileColors.sub })
export const personActions = style({ display: 'flex', flexWrap: 'wrap', gap: '0 16px' })

/* 이번 주 수업 */
export const weekCard = style({
  ...column,
  ...card,
  gap: '12px',
  padding: '24px 20px',
  backgroundColor: mobileColors.surfaceSoft,
  border: `1px solid ${colors.white}`,
})
export const weekDays = style({ ...column, borderRadius: '12px', overflow: 'hidden' })
export const weekDay = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  minHeight: '50px',
  padding: '12px 16px',
  selectors: {
    '&[data-today="true"]': { backgroundColor: colors.primary50 },
    '& + &': { marginTop: '1px' },
    '& + &::before': {
      content: '""',
      position: 'absolute',
      top: '-1px',
      left: '16px',
      right: '16px',
      height: '1px',
      backgroundColor: mobileColors.divider,
    },
  },
})
export const weekDate = style({ display: 'flex', alignItems: 'baseline', gap: '4px', width: '52px', flexShrink: 0 })
export const weekNum = style({
  ...mobileType.bodyMStrong,
  selectors: { [`${weekDay}[data-today="true"] &`]: { color: colors.primary500 } },
})
export const weekLabel = style({
  ...mobileType.caption,
  color: mobileColors.sub,
  selectors: { [`${weekDay}[data-today="true"] &`]: { color: colors.primary500 } },
})
export const weekClasses = style({ display: 'flex', flexWrap: 'wrap', gap: '8px', flex: 1, minWidth: 0 })
export const weekClass = style({
  ...mobileType.captionStrong,
  ...truncateRules,
  maxWidth: '100%',
  padding: '4px 8px',
  borderRadius: '8px',
  border: `1px solid ${mobileColors.divider}`,
  backgroundColor: colors.white,
  color: mobileColors.body,
  selectors: { '&:active': { backgroundColor: colors.gray50 } },
})
export const weekEmpty = style({ ...mobileType.caption, color: mobileColors.disabled })

/* 클랫 소식 */
export const news = style({
  ...card,
  padding: '4px 0',
  boxShadow: mobileShadow.news,
  overflow: 'hidden',
})
export const newsTrack = style({
  display: 'flex',
  transition: 'transform 350ms ease-in-out',
  selectors: {
    '&[data-index="1"]': { transform: 'translateX(-100%)' },
    '&[data-index="2"]': { transform: 'translateX(-200%)' },
  },
})
export const newsRow = style({
  flex: '0 0 100%',
  minWidth: 0,
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '16px 20px',
})
export const newsContent = style({ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: '8px' })
export const newsTag = style({
  display: 'inline-flex',
  alignItems: 'center',
  flexShrink: 0,
  height: '23px',
  padding: '0 8px',
  borderRadius: '4px',
  backgroundColor: colors.gray50,
  color: colors.gray600,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
})
export const newsTitle = style({ ...mobileType.bodyMStrong, ...truncateRules, color: mobileColors.title })
export const newsEmpty = style({ ...mobileType.bodyM, margin: 0, padding: '16px 20px', color: mobileColors.sub })
