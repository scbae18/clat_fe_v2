import { style, type StyleRule } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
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

export const body = style({ ...column, gap: '40px', padding: '8px 20px 48px' })
export const picker = style({ ...column, gap: '12px' })
export const pickerHead = style({ ...row, gap: '8px' })
export const month = style([
  ...btn,
  { ...row, ...mobileType.titleSub, gap: '4px', minHeight: '36px', borderRadius: '8px', whiteSpace: 'nowrap' },
])
export const weekNav = style({ ...row, flex: 1, justifyContent: 'flex-end', gap: '4px' })

/* 그림자가 잘리지 않도록 스크롤 영역을 바깥으로 넓힌다. */
export const strip = style({
  display: 'flex',
  gap: '4px',
  margin: '-12px -20px -16px',
  padding: '12px 20px 16px',
  overflowX: 'auto',
  overscrollBehaviorX: 'contain',
  scrollSnapType: 'x proximity',
  scrollPadding: '0 20px',
  scrollbarWidth: 'none',
  '::-webkit-scrollbar': { display: 'none' },
})
export const day = style([
  ...btn,
  {
    ...column,
    alignItems: 'center',
    gap: '4px',
    flex: '0 0 calc((100% - 16px) / 5)',
    padding: '16px 4px',
    borderRadius: '16px',
    scrollSnapAlign: 'start',
    color: mobileColors.title,
    selectors: {
      '&[aria-pressed="true"]': { backgroundColor: colors.white, boxShadow: mobileShadow.card, color: colors.primary500 },
    },
  },
])
export const weekday = style({
  ...mobileType.bodyM,
  lineHeight: '24px',
  fontWeight: 400,
  color: mobileColors.sub,
  selectors: { [`${day}[aria-pressed="true"] &`]: { color: colors.primary500 } },
})
export const dayNum = style({ ...mobileType.titleSub })
export const dot = style({ height: '4px', display: 'flex' })

export const events = style({ ...column, gap: '12px' })
export const eventsHead = style({ ...row, gap: '12px', padding: '0 4px' })
export const eventsCount = style({ ...mobileType.bodyMStrong, flex: 1, color: colors.primary500, whiteSpace: 'nowrap' })
export const toggle = style([...btn, { ...row, ...mobileType.bodyM, gap: '4px', color: mobileColors.sub, borderRadius: '8px' }])
export const flip = style({ transform: 'rotate(180deg)' })
export const eventList = style({
  ...column,
  margin: 0,
  padding: '4px 0',
  listStyle: 'none',
  borderRadius: '16px',
  backgroundColor: colors.white,
  boxShadow: mobileShadow.news,
})
export const eventItem = style({
  position: 'relative',
  selectors: {
    '& + &::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: '20px',
      right: '20px',
      height: '1px',
      backgroundColor: mobileColors.divider,
    },
  },
})
export const eventRow = style([...btn, { ...row, gap: '12px', width: '100%', padding: '16px 20px' }])
export const eventCopy = style({ ...column, flex: 1, gap: '4px' })
export const eventLine = style({ ...row, gap: '8px' })
export const eventTitle = style({
  ...mobileType.bodyL,
  lineHeight: 1.4,
  minWidth: 0,
  selectors: { [`${eventRow}[aria-pressed="true"] &`]: { color: mobileColors.placeholder, textDecoration: 'line-through' } },
})
export const eventTag = style({
  ...mobileType.caption,
  ...truncateRules,
  lineHeight: '23px',
  maxWidth: '50%',
  flexShrink: 0,
  padding: '0 8px',
  borderRadius: '4px',
  backgroundColor: colors.gray50,
  color: mobileColors.sub,
})
export const eventNote = style({ ...mobileType.bodyM, color: mobileColors.sub, whiteSpace: 'pre-line' })

export const section = style({ ...column, gap: '24px' })
export const sectionHead = style({ ...column, gap: '4px' })
export const heading = style({ ...mobileType.titleSub, margin: 0, color: mobileColors.title, whiteSpace: 'nowrap' })
export const headingRow = style({ ...row, gap: '8px', flexWrap: 'wrap' })
export const count = style({ ...mobileType.titleSub, color: colors.primary500 })
export const sub = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.sub })

export const card = style({
  ...column,
  gap: '16px',
  padding: '24px',
  borderRadius: '16px',
  backgroundColor: colors.white,
  boxShadow: mobileShadow.card,
})
export const cardTop = style({ ...row, gap: '8px' })
export const cardTitle = style({ ...mobileType.titleCard, flex: 1, minWidth: 0, margin: 0 })
export const progress = style({ ...column, gap: '8px' })
export const progressRow = style({ ...row, ...mobileType.bodyM, justifyContent: 'space-between', color: mobileColors.sub })
export const percent = style({ ...mobileType.bodyMStrong, color: colors.primary500 })

export const addCard = style([
  ...btn,
  {
    ...center,
    ...mobileType.bodyL,
    flexDirection: 'column',
    gap: '16px',
    minHeight: '166px',
    padding: '24px 20px',
    borderRadius: '16px',
    backgroundColor: colors.gray50,
    boxShadow: mobileShadow.card,
    color: colors.gray300,
    textAlign: 'center',
  },
])
export const addCopy = style({ ...column, gap: '8px' })
export const addText = style({ ...mobileType.bodyM, whiteSpace: 'pre-line' })

export const calHead = style({ ...row, justifyContent: 'space-between' })
export const calGrid = style({ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: '8px 4px', justifyItems: 'center' })
export const calWeekday = style({
  ...mobileType.caption,
  color: mobileColors.sub,
  selectors: { '&:nth-child(7)': { color: colors.error500 } },
})
export const calCell = style([
  ...btn,
  {
    ...center,
    ...mobileType.bodyM,
    width: '100%',
    maxWidth: '40px',
    height: '40px',
    borderRadius: '999px',
    color: mobileColors.title,
    selectors: {
      '&[data-sunday="true"]': { color: colors.error500 },
      '&[data-out="true"]': { color: colors.gray300 },
      '&[data-today="true"]': { backgroundColor: colors.primary50, color: colors.primary500 },
      '&[aria-pressed="true"]': { backgroundColor: colors.primary500, color: colors.white },
    },
  },
])

export const templateGroup = style({ ...column, gap: '8px' })
export const templateName = style({ ...mobileType.bodyLStrong, margin: 0, color: mobileColors.title })
export const tagList = style({ ...row, flexWrap: 'wrap', gap: '6px' })
export const tag = style({
  ...mobileType.caption,
  padding: '4px 8px',
  borderRadius: '4px',
  backgroundColor: colors.gray50,
  color: mobileColors.body,
  selectors: {
    '&[data-tone="brand"]': { backgroundColor: colors.primary50, color: colors.primary500 },
    '&[data-tone="dropped"]': { backgroundColor: colors.error50, color: colors.error500, textDecoration: 'line-through' },
  },
})
