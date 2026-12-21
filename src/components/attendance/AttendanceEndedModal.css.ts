import { keyframes, style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'

const reduceMotion = {
  '(prefers-reduced-motion: reduce)': {
    animation: 'none',
  },
} as const

const modalEnter = keyframes({
  from: { opacity: 0, transform: 'translateY(16px)' },
  to: { opacity: 1, transform: 'translateY(0)' },
})

const circlePop = keyframes({
  from: { transform: 'scale(0.6)' },
  to: { transform: 'scale(1)' },
})

const checkDraw = keyframes({
  from: { strokeDashoffset: 1 },
  to: { strokeDashoffset: 0 },
})

const statEnter = keyframes({
  from: { opacity: 0, transform: 'translateY(8px)' },
  to: { opacity: 1, transform: 'translateY(0)' },
})

export const dialogEnterStyle = style({
  animation: `${modalEnter} 220ms ease-out both`,
  '@media': reduceMotion,
})

export const rootStyle = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  width: '100%',
})

export const iconWrapStyle = style({
  width: '60px',
  height: '60px',
  marginBottom: '20px',
  alignSelf: 'center',
})

export const circleStyle = style({
  transformOrigin: 'center',
  transformBox: 'fill-box',
  animation: `${circlePop} 200ms ease-out 200ms both`,
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animation: 'none',
      transform: 'none',
    },
  },
})

export const checkStyle = style({
  strokeDasharray: 1,
  strokeDashoffset: 1,
  animation: `${checkDraw} 300ms ease-out 400ms both`,
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animation: 'none',
      strokeDashoffset: 0,
    },
  },
})

export const titleStyle = style({
  margin: 0,
  marginBottom: '32px',
  fontSize: fontStyles.headingLg.fontSize,
  fontWeight: 600,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray900,
  textAlign: 'center',
})

export const summaryRowStyle = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr 1fr',
  gap: '8px',
  marginBottom: '40px',
})

export const summaryCardStyle = style({
  backgroundColor: colors.gray50,
  borderRadius: '12px',
  padding: '16px 8px 24px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animation: 'none',
      opacity: 1,
      transform: 'none',
    },
  },
})

export const summaryCardDelay0Style = style({
  animation: `${statEnter} 250ms ease-out 700ms both`,
  '@media': reduceMotion,
})

export const summaryCardDelay1Style = style({
  animation: `${statEnter} 250ms ease-out 780ms both`,
  '@media': reduceMotion,
})

export const summaryCardDelay2Style = style({
  animation: `${statEnter} 250ms ease-out 860ms both`,
  '@media': reduceMotion,
})

export const summaryInnerStyle = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '12px',
})

export const summaryLabelPrimaryStyle = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  color: colors.primary500,
})

export const summaryLabelMutedStyle = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  color: colors.gray700,
})

export const summaryValuePrimaryStyle = style({
  margin: 0,
  fontSize: '40px',
  fontWeight: 600,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.primary500,
})

export const summaryValueMutedStyle = style({
  margin: 0,
  fontSize: '40px',
  fontWeight: 600,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray700,
})
