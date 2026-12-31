import { style, styleVariants, type StyleRule } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { truncateRules } from '@/styles/tokens/textOverflow'
import { mobileButtonReset, mobileColors, mobileFocus, mobileShadow, mobileType } from '@/styles/tokens/mobile'

const column: StyleRule = { display: 'flex', flexDirection: 'column', minWidth: 0 }
const row: StyleRule = { display: 'flex', alignItems: 'center', minWidth: 0 }

export const head = style({ ...column, gap: '8px' })
export const headText = style({ ...column, gap: '4px' })
export const filters = style({ display: 'flex', flexWrap: 'wrap', gap: '8px' })
export const filter = style([
  mobileButtonReset,
  mobileFocus,
  {
    ...mobileType.bodyM,
    ...truncateRules,
    display: 'inline-block',
    minWidth: '52px',
    maxWidth: '100%',
    height: '32px',
    padding: '0 12px',
    borderRadius: '999px',
    border: `1px solid ${mobileColors.border}`,
    backgroundColor: colors.white,
    color: mobileColors.body,
    textAlign: 'center',
    selectors: {
      '&[aria-pressed="true"]': {
        borderColor: colors.primary500,
        backgroundColor: colors.primary500,
        color: colors.white,
        fontWeight: 700,
      },
    },
  },
])

export const metrics = style({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px' })
export const metric = style({
  ...column,
  gap: '4px',
  padding: '16px 20px',
  borderRadius: '12px',
  backgroundColor: mobileColors.surfaceSoft,
  boxShadow: mobileShadow.card,
  selectors: { '&[data-brand="true"]': { backgroundColor: colors.primary100 } },
})
export const metricLabel = style({
  ...mobileType.bodyM,
  ...truncateRules,
  margin: 0,
  color: mobileColors.sub,
  selectors: { [`${metric}[data-brand="true"] &`]: { color: colors.primary500 } },
})
export const metricValue = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-end',
  columnGap: '4px',
  margin: 0,
  color: mobileColors.title,
  selectors: {
    [`${metric}[data-brand="true"] &`]: { color: colors.primary500 },
    '&[data-low="true"]': { color: colors.error500 },
  },
})
export const metricNum = style({ ...mobileType.numberL })
export const metricUnit = style({
  ...mobileType.bodyM,
  height: '24px',
  color: mobileColors.body,
  selectors: {
    [`${metric}[data-brand="true"] &`]: { color: colors.primary500 },
    [`${metricValue}[data-low="true"] &`]: { color: colors.error500 },
  },
})
export const delta = style({
  ...mobileType.captionStrong,
  paddingBottom: '6px',
  whiteSpace: 'nowrap',
  color: colors.error500,
  selectors: { '&[data-up="true"]': { color: colors.success500 } },
})

export const chart = style({
  ...column,
  flex: '0 0 280px',
  gap: '12px',
  padding: '16px',
  borderRadius: '16px',
  backgroundColor: colors.white,
  boxShadow: mobileShadow.card,
})
export const trendCard = style([chart, { flexBasis: '296px' }])
export const chartHead = style({ ...row, justifyContent: 'space-between', gap: '8px', minHeight: '20px' })
export const chartTitle = style({ ...mobileType.bodyMStrong, ...truncateRules, margin: 0, color: mobileColors.body })
export const chartMeta = style({ ...mobileType.bodyMStrong, flexShrink: 0, color: colors.primary500 })
export const chartEmpty = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.sub })

export const legend = style({ ...row, gap: '12px', flexShrink: 0 })
export const legendItem = style({ ...row, ...mobileType.caption, gap: '4px', color: mobileColors.sub, whiteSpace: 'nowrap' })
const dotBase = style({ width: '8px', height: '8px', flexShrink: 0, borderRadius: '999px' })
export const dot = styleVariants({
  brand: [dotBase, { backgroundColor: colors.primary500 }],
  task: [dotBase, { backgroundColor: colors.success500 }],
  late: [dotBase, { backgroundColor: colors.primary300 }],
  absent: [dotBase, { backgroundColor: mobileColors.absent }],
  other: [dotBase, { backgroundColor: colors.gray300 }],
})

export const plot = style({ position: 'relative', width: '264px', height: '200px' })
export const plotSvg = style({ display: 'block', overflow: 'visible', fontFamily: 'inherit', letterSpacing: '-0.04em' })
export const plotHit = style({ fill: 'transparent', cursor: 'pointer', outline: 'none' })
export const tip = style({
  ...column,
  position: 'absolute',
  top: 0,
  left: '40px',
  zIndex: 1,
  gap: '4px',
  minWidth: '140px',
  padding: '10px 12px',
  borderRadius: '12px',
  border: `1px solid ${mobileColors.divider}`,
  backgroundColor: colors.white,
  boxShadow: mobileShadow.raised,
  pointerEvents: 'none',
  selectors: { '&[data-side="right"]': { left: 'auto', right: 0 } },
})
export const tipTitle = style({ ...mobileType.captionStrong, margin: 0, color: mobileColors.title })
export const tipRow = style({ ...row, justifyContent: 'space-between', gap: '12px', margin: 0 })
export const tipValue = style({ ...mobileType.captionStrong, color: mobileColors.title })

export const attendCard = style([chart, { justifyContent: 'space-between', selectors: { '&[data-tall="true"]': { justifyContent: 'flex-start' } } }])
export const attendBody = style({ ...column, gap: '12px' })
export const donut = style({ position: 'relative', width: '160px', height: '160px', alignSelf: 'center' })
export const donutCenter = style({
  position: 'absolute',
  inset: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
})
export const donutRate = style({ ...mobileType.numberL, color: mobileColors.title })
export const donutCaption = style({ ...mobileType.caption, color: colors.gray500 })
export const attendLegend = style({ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px', margin: 0 })
export const attendItem = style([legendItem, { color: mobileColors.body }])

export const bars = style({ ...column, gap: '12px', maxHeight: '200px', overflowY: 'auto' })
export const barItem = style({ ...column, gap: '4px', flexShrink: 0 })
export const barLabel = style({ ...row, ...mobileType.bodyM, justifyContent: 'space-between', gap: '8px', margin: 0 })
export const barName = style({ ...truncateRules })
export const barRate = style({
  ...mobileType.bodyMStrong,
  flexShrink: 0,
  selectors: { '&[data-low="true"]': { color: colors.error500 } },
})
export const track = style({
  display: 'block',
  width: '100%',
  height: '8px',
  flexShrink: 0,
  borderRadius: '999px',
  backgroundColor: colors.gray50,
  color: colors.primary500,
  selectors: { '&[data-low="true"]': { color: colors.error500 } },
})

export const summary = style({ ...column, gap: '16px' })
export const summaryBlock = style({ ...column, gap: '4px' })
export const summaryLabel = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.sub })
export const summaryNote = style({ ...mobileType.caption, margin: 0, color: mobileColors.sub })
export const summaryList = style({ ...column, gap: '8px', marginTop: '4px' })
export const summaryStudent = style({ display: 'flex', alignItems: 'baseline', gap: '8px' })
export const summaryName = style({ ...mobileType.bodyMStrong, flexShrink: 0, color: colors.primary500 })
export const summaryReason = style({ ...mobileType.bodyM, color: mobileColors.body })
export const summaryMore = style({ alignSelf: 'flex-start' })

export const blank = style({
  ...column,
  alignItems: 'center',
  gap: '8px',
  padding: '32px 20px',
  borderRadius: '16px',
  backgroundColor: colors.white,
  boxShadow: mobileShadow.card,
  textAlign: 'center',
})
export const blankGlyph = style({ marginBottom: '4px' })
export const blankTitle = style({ ...mobileType.bodyLStrong, margin: 0 })
export const blankBody = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.sub })
export const blankAction = style([
  mobileFocus,
  {
    ...mobileType.bodyMStrong,
    display: 'inline-flex',
    alignItems: 'center',
    height: '36px',
    marginTop: '8px',
    padding: '0 16px',
    borderRadius: '8px',
    backgroundColor: colors.primary50,
    color: colors.primary500,
  },
])
