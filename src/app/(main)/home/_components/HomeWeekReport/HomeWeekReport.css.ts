import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'

export const card = style({
  background: colors.white,
  borderRadius: '12px',
  boxShadow: '0 2px 10px rgba(20, 30, 70, 0.05)',
  padding: '18px 20px 20px',
})

export const head = style({
  display: 'flex',
  justifyContent: 'space-between',
  gap: '12px',
  alignItems: 'flex-start',
  marginBottom: '14px',
})

export const headMain = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '10px',
  minWidth: 0,
})

export const title = style({
  margin: 0,
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  color: colors.gray900,
})

export const filters = style({
  display: 'flex',
  gap: '6px',
  overflowX: 'auto',
  maxWidth: '100%',
})

export const filter = style({
  border: `1px solid ${colors.gray100}`,
  background: colors.white,
  color: colors.gray700,
  borderRadius: '999px',
  padding: '5px 12px',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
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
  color: colors.gray500,
  margin: '6px 0 0',
  flexShrink: 0,
})

export const kpis = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: '10px',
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
})

export const unit = style({
  fontSize: '14px',
  fontWeight: 500,
  letterSpacing: '-0.14px',
  color: colors.gray500,
})

export const delta = style({
  ...fontStyles.labelSm,
  marginLeft: '4px',
  selectors: {
    '&[data-up="true"]': { color: colors.success500 },
    '&[data-up="false"]': { color: colors.error500 },
  },
})

export const charts = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 391fr) minmax(0, 199fr) minmax(0, 192fr)',
  marginTop: '16px',
  '@media': {
    [media.phone]: {
      gridTemplateColumns: '1fr',
      gap: '20px',
    },
  },
})

export const chart = style({
  minWidth: 0,
  selectors: {
    '&:not(:first-child)': {
      borderLeft: `1px solid ${colors.gray100}`,
      paddingLeft: '16px',
      marginLeft: '8px',
    },
  },
  '@media': {
    [media.phone]: {
      selectors: {
        '&:not(:first-child)': {
          borderLeft: 'none',
          paddingLeft: 0,
          marginLeft: 0,
        },
      },
    },
  },
})

export const chartHead = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '8px',
  marginBottom: '8px',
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
  gap: '6px',
  ...fontStyles.labelSm,
  color: colors.gray600,
})

export const swatch = style({
  width: '8px',
  height: '8px',
  borderRadius: '50%',
  display: 'inline-block',
  marginLeft: '6px',
  selectors: {
    '&[data-tone="learn"]': { background: colors.primary500 },
    '&[data-tone="task"]': { background: '#4CA67A' },
    '&[data-tone="present"]': { background: colors.primary500 },
    '&[data-tone="late"]': { background: '#8FB0F2' },
    '&[data-tone="absent"]': { background: '#F3A0A8' },
  },
})

export const chartBox = style({
  height: '220px',
})

export const empty = style({
  ...fontStyles.bodyMd,
  color: colors.gray500,
  margin: 0,
})

export const donutWrap = style({
  position: 'relative',
  width: '80%',
  aspectRatio: '1',
  margin: '12px auto 8px',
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
  lineHeight: 1.2,
  letterSpacing: '-0.28px',
  color: colors.primary500,
})

export const donutCaption = style({
  ...fontStyles.labelSm,
  color: colors.gray500,
})

export const attendLegend = style({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '8px 10px',
  margin: '8px 0 0',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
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
  gap: '12px',
})

export const barLabel = style({
  display: 'flex',
  justifyContent: 'space-between',
  ...fontStyles.labelSm,
  color: colors.gray700,
  marginBottom: '4px',
})

export const track = style({
  display: 'block',
  height: '6px',
  borderRadius: '999px',
  background: colors.gray75,
  overflow: 'hidden',
})

export const fill = style({
  display: 'block',
  height: '100%',
  borderRadius: '999px',
  background: colors.primary500,
  selectors: {
    '&[data-low="true"]': { background: colors.error500 },
  },
})
