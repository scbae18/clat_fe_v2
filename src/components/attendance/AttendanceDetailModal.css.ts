import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'

const line = '#EDEDF2'

export const rootStyle = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: '24px',
  width: '100%',
  minHeight: 0,
})

export const timerIconWrapStyle = style({
  width: '56px',
  height: '56px',
  borderRadius: '999px',
  backgroundColor: colors.primary50,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: colors.primary400,
  flexShrink: 0,
  overflow: 'hidden',
})

export const titleStyle = style({
  margin: 0,
  fontSize: fontStyles.headingMd.fontSize,
  fontWeight: 600,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const metaRowStyle = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '16px',
})

export const codePillStyle = style({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '3px 8px',
  borderRadius: '6px',
  backgroundColor: colors.gray50,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const metaTextStyle = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray700,
})

export const summaryRowStyle = style({
  display: 'flex',
  gap: '10px',
  width: '100%',
})

export const summaryCardRecipe = recipe({
  base: {
    flex: '1 1 0',
    minWidth: 0,
    backgroundColor: colors.background,
    borderRadius: '12px',
    padding: '18px 16px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
  },
  variants: {
    tone: {
      present: { color: colors.success500 },
      late: { color: colors.warning500 },
      unconfirmed: { color: colors.gray500 },
    },
  },
})

export const summaryLabelStyle = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
})

export const summaryValueStyle = style({
  margin: 0,
  fontSize: '28px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
})

export const pillsRowStyle = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
})

export const chipRecipe = recipe({
  base: {
    borderRadius: '999px',
    padding: '6px 14px',
    cursor: 'pointer',
    fontSize: fontStyles.bodyMd.fontSize,
    lineHeight: '140%',
    letterSpacing: '-0.01em',
    border: '1px solid transparent',
  },
  variants: {
    active: {
      true: {
        backgroundColor: colors.primary500,
        color: colors.white,
        fontWeight: 700,
      },
      false: {
        backgroundColor: colors.white,
        color: colors.gray700,
        fontWeight: 500,
        borderColor: line,
        selectors: {
          '&:hover': {
            backgroundColor: colors.gray50,
          },
        },
      },
    },
  },
})

export const listStyle = style({
  display: 'flex',
  flexDirection: 'column',
  minHeight: 0,
})

export const studentRowStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '12px 4px',
  borderBottom: `1px solid ${line}`,
  minWidth: 0,
})

export const studentTextStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  flex: '1 1 auto',
  minWidth: 0,
})

export const studentNameStyle = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

export const captionRecipe = recipe({
  base: {
    fontSize: fontStyles.labelSm.fontSize,
    fontWeight: 500,
    lineHeight: '140%',
    letterSpacing: '-0.01em',
  },
  variants: {
    tone: {
      muted: { color: colors.gray500 },
      alert: { color: colors.error500 },
    },
  },
})

export const statusGroupStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  flexShrink: 0,
})

export const statusButtonRecipe = recipe({
  base: {
    border: 'none',
    borderRadius: '6px',
    padding: '4px 10px',
    cursor: 'pointer',
    fontSize: fontStyles.labelSm.fontSize,
    fontWeight: 700,
    lineHeight: '140%',
    letterSpacing: '-0.01em',
    ':disabled': {
      cursor: 'default',
      opacity: 0.6,
    },
  },
  variants: {
    tone: {
      idle: {
        backgroundColor: colors.gray50,
        color: colors.gray500,
      },
      present: {
        backgroundColor: colors.success500,
        color: colors.white,
      },
      late: {
        backgroundColor: colors.warning500,
        color: colors.white,
      },
      absent: {
        backgroundColor: colors.error500,
        color: colors.white,
      },
    },
  },
})

export const endWrapStyle = style({
  marginTop: '24px',
})
