import { keyframes, style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'

const fadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
})

const fadeOut = keyframes({
  from: { opacity: 1 },
  to: { opacity: 0 },
})

export const writingStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  animation: `${fadeIn} 0.15s ease-out`,
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animation: 'none',
    },
  },
})

export const writingLeaveStyle = style({
  animation: `${fadeOut} 0.1s ease-out forwards`,
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animation: 'none',
    },
  },
})

export const typingRowStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  minHeight: '20px',
})

export const dotStyle = style({
  width: '6px',
  height: '6px',
  borderRadius: '50%',
  backgroundColor: colors.primary500,
  flexShrink: 0,
})

export const typingLabelStyle = style({
  margin: 0,
  marginLeft: '8px',
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.primary500,
})

export const skeletonStyle = style({
  height: '10px',
  borderRadius: '5px',
  backgroundColor: colors.disabledBg,
})

export const skeletonWideStyle = style({
  width: '100%',
})

export const skeletonMidStyle = style({
  width: '82%',
})

export const skeletonShortStyle = style({
  width: '90%',
})

export const linesStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1em',
  fontSize: fontStyles.bodyLg.fontSize,
})

export const lineClipStyle = style({
  display: 'block',
  overflow: 'hidden',
})

export const blockTextStyle = style({
  display: 'block',
})
