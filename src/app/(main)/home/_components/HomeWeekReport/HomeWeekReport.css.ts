import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'

export const card = style({
  background: colors.white,
  borderRadius: '12px',
  boxShadow: '0 2px 10px rgba(20, 30, 70, 0.05)',
  padding: '18px 20px 20px',
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
})

export const head = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
  gap: '12px 16px',
})

export const title = style({
  margin: 0,
  flexShrink: 0,
  display: 'flex',
  alignItems: 'center',
  minHeight: '29px',
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  color: colors.gray900,
})

export const filterRow = style({
  flex: '1 1 280px',
  minWidth: 0,
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: '12px',
})

export const filters = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '4px',
  minWidth: 0,
})

export const filter = style({
  border: `1px solid ${colors.gray100}`,
  background: colors.white,
  color: colors.gray700,
  borderRadius: '999px',
  padding: '5px 12px',
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  transition: 'background 180ms ease, border-color 180ms ease, color 180ms ease',
  selectors: {
    '&[data-active="true"]': {
      background: colors.primary500,
      borderColor: colors.primary500,
      color: colors.white,
    },
  },
})

export const asOf = style({
  ...fontStyles.labelSm,
  display: 'inline-flex',
  alignItems: 'center',
  boxSizing: 'border-box',
  height: '29px',
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray500,
  margin: 0,
  marginLeft: 'auto',
  flexShrink: 0,
  whiteSpace: 'nowrap',
})

export const kpis = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: '12px',
  '@media': {
    [media.phone]: {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    },
  },
})

export const kpi = style({
  background: colors.white,
  border: `1px solid ${colors.gray100}`,
  borderRadius: '10px',
  padding: '14px 16px 10px',
  display: 'flex',
  flexDirection: 'column',
  gap: '7px',
})

export const kpiLabel = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray700,
})

export const kpiValue = style({
  margin: 0,
  display: 'flex',
  alignItems: 'baseline',
  gap: '2px',
  fontSize: '28px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.28px',
  color: colors.primary500,
  selectors: {
    '&[data-low="true"]': { color: colors.error500 },
  },
})

export const unit = style({
  fontSize: '14px',
  fontWeight: 500,
  letterSpacing: '-0.14px',
  color: colors.gray500,
})

export const delta = style({
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  selectors: {
    '&[data-up="true"]': { color: colors.success500 },
    '&[data-up="false"]': { color: colors.error500 },
  },
})

export const charts = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 391fr) 1px minmax(0, 199fr) 1px minmax(0, 192fr)',
  alignItems: 'stretch',
  '@media': {
    [media.phone]: {
      gridTemplateColumns: '1fr',
      gap: '20px',
    },
  },
})

export const sep = style({
  background: colors.gray100,
  width: '1px',
  '@media': {
    [media.phone]: {
      display: 'none',
    },
  },
})

export const trend = style({
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  padding: '0 24px 0 4px',
  '@media': {
    [media.phone]: {
      padding: 0,
    },
  },
})

export const attend = style({
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: '12px',
  padding: '0 24px',
  '@media': {
    [media.phone]: {
      justifyContent: 'flex-start',
      padding: 0,
    },
  },
})

export const barsCol = style({
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '30px',
  padding: '0 4px 0 24px',
  selectors: {
    '&[data-mode="summary"]': { gap: '20px' },
  },
  '@media': {
    [media.phone]: {
      gap: '16px',
      padding: 0,
    },
  },
})

export const chartHead = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '8px',
  marginBottom: 0,
})

export const chartTitle = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray900,
  whiteSpace: 'nowrap',
})

export const chartMeta = style({
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.primary500,
  whiteSpace: 'nowrap',
})

export const legend = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '12px',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray700,
})

export const legendItem = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '5px',
})

export const swatch = style({
  width: '8px',
  height: '8px',
  borderRadius: '50%',
  display: 'inline-block',
  flexShrink: 0,
  selectors: {
    '&[data-tone="learn"]': { background: colors.primary500 },
    '&[data-tone="task"]': { background: '#4CA67A' },
    '&[data-tone="present"]': { background: colors.primary500 },
    '&[data-tone="late"]': { background: '#8FB0F2' },
    '&[data-tone="absent"]': { background: '#F3A0A8' },
  },
})

export const chartBox = style({
  height: '283px',
  position: 'relative',
})

export const tip = style({
  minWidth: '148px',
  padding: '10px 12px',
  borderRadius: '10px',
  background: colors.white,
  border: `1px solid ${colors.gray100}`,
  boxShadow: '0 4px 16px rgba(54, 55, 68, 0.12)',
})

export const tipTitle = style({
  margin: '0 0 6px',
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: 1.45,
  letterSpacing: '-0.03em',
  color: colors.gray900,
})

export const tipRow = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '12px',
  marginTop: '2px',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.45,
  letterSpacing: '-0.03em',
  color: colors.gray700,
})

export const tipLabel = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  color: colors.gray500,
})

export const empty = style({
  ...fontStyles.bodyMd,
  color: colors.gray500,
  margin: 0,
})

export const donutWrap = style({
  position: 'relative',
  width: '160px',
  maxWidth: '100%',
  aspectRatio: '1',
  margin: '0 auto',
})

export const donut = style({
  width: '100%',
  height: '100%',
})

export const donutCenter = style({
  position: 'absolute',
  inset: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
})

export const donutRate = style({
  fontSize: '28px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.28px',
  color: colors.gray900,
})

export const donutCaption = style({
  ...fontStyles.labelSm,
  color: colors.gray500,
})

export const attendLegend = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '4px',
  margin: 0,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray700,
})

export const attendItem = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
})

export const bars = style({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '35px',
  '@media': {
    [media.phone]: {
      gap: '16px',
    },
  },
})

export const barLabel = style({
  display: 'flex',
  justifyContent: 'space-between',
  gap: '8px',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray700,
  marginBottom: '5px',
})

export const barRate = style({
  fontWeight: 700,
  color: colors.gray900,
  selectors: {
    '&[data-low="true"]': { color: colors.error500 },
  },
})

export const track = style({
  display: 'block',
  height: '8px',
  borderRadius: '4px',
  background: colors.gray75,
  overflow: 'hidden',
})

export const fill = style({
  display: 'block',
  height: '100%',
  borderRadius: '4px',
  background: '#1E2864',
  selectors: {
    '&[data-low="true"]': { background: colors.error500 },
  },
})

export const summary = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
})

export const summaryBlock = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
})

export const summaryLabel = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.primary500,
})

export const summaryValueRow = style({
  display: 'flex',
  alignItems: 'baseline',
  gap: '6px',
  marginTop: '4px',
})

export const summaryValue = style({
  margin: 0,
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  color: colors.gray900,
})

export const summaryDelta = style({
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  selectors: {
    '&[data-up="true"]': { color: '#4CA67A' },
    '&[data-up="false"]': { color: colors.error500 },
  },
})

export const summaryRateRow = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '8px',
})

export const summaryRate = style({
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray900,
  selectors: {
    '&[data-low="true"]': { color: colors.error500 },
  },
})

export const summaryNote = style({
  margin: '6px 0 0',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray500,
})

export const summaryStudents = style({
  listStyle: 'none',
  margin: '4px 0 0',
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
})

export const summaryStudent = style({
  display: 'flex',
  flexDirection: 'column',
  padding: '4px 0',
  selectors: {
    '&:not(:first-child)': {
      borderTop: `1px solid ${colors.gray100}`,
    },
  },
})

export const summaryName = style({
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray900,
  textDecoration: 'none',
})

export const summaryReason = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray700,
})

export const summaryMore = style({
  marginTop: '4px',
  border: 'none',
  background: 'transparent',
  padding: '2px 0',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.primary500,
  cursor: 'pointer',
})

export const blank = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '12px',
  borderRadius: '16px',
  background: '#F6F7FA',
  overflow: 'hidden',
})

export const blankMark = style({
  position: 'relative',
  width: '72px',
  height: '72px',
  flexShrink: 0,
})

export const blankGlyph = style({
  position: 'absolute',
  left: '4.15px',
  top: '6.9px',
  width: '63.6923px',
  height: '58.2017px',
})

export const blankTitle = style({
  ...fontStyles.headingMd,
  margin: 0,
  lineHeight: 1.4,
  letterSpacing: '-0.2px',
  color: colors.gray900,
  textAlign: 'center',
})

export const blankBody = style({
  ...fontStyles.bodyMd,
  margin: 0,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray700,
  textAlign: 'center',
})

export const blankAction = style({
  ...fontStyles.titleSm,
  boxSizing: 'border-box',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '36px',
  padding: '8px 12px',
  borderRadius: '6px',
  border: `1.5px solid ${colors.primary500}`,
  background: colors.white,
  color: colors.primary500,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  selectors: {
    '&:hover': {
      background: colors.gray50,
    },
    '&:active': {
      background: colors.gray100,
    },
  },
})
