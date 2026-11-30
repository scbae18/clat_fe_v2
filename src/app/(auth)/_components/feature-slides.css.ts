import { globalStyle, style, styleVariants } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'

const cardShadow = '0 24px 48px rgba(13, 23, 89, 0.28)'
const copyColor = 'rgba(255, 255, 255, 0.78)'

export const slideStageStyle = style({
  position: 'absolute',
  left: '50%',
  top: '50%',
  width: '672px',
  height: '1032px',
  overflow: 'hidden',
  transform: 'translate(-50%, -50%) scale(min(1, calc(100cqh / 1032px)))',
  transformOrigin: 'center center',
})

export const panelChromeStyle = style({
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
})

export const slideTrackStyle = style({
  position: 'relative',
  zIndex: 1,
  display: 'flex',
  width: '2688px',
  height: '1032px',
  transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
})

export const slideTrackPosition = styleVariants({
  0: { transform: 'translateX(0)' },
  1: { transform: 'translateX(-672px)' },
  2: { transform: 'translateX(-1344px)' },
  3: { transform: 'translateX(-2016px)' },
})

export const slideTrackInstantStyle = style({
  transition: 'none',
})

export const slideStyle = style({
  position: 'relative',
  flex: '0 0 672px',
  width: '672px',
  height: '1032px',
  overflow: 'hidden',
})

export const frameStyle = style({
  position: 'absolute',
  overflow: 'hidden',
  backgroundColor: colors.white,
  boxShadow: cardShadow,
})

globalStyle(`${frameStyle} img`, {
  display: 'block',
  width: '100%',
  height: '100%',
  maxWidth: 'none',
  objectFit: 'cover',
})

export const homePreviewStyle = style({
  left: '61px',
  top: '170px',
  width: '490px',
  height: '367px',
  borderRadius: '14px',
})

export const homePhoneStyle = style({
  left: '461px',
  top: '320px',
  zIndex: 2,
  width: '156px',
  height: '312px',
  borderRadius: '18px',
})

export const aiPreviewStyle = style({
  left: '48px',
  top: '170px',
  width: '490px',
  height: '367px',
  borderRadius: '14px',
})

export const parentPastStyle = style({
  left: '-5px',
  top: '174px',
  width: '200px',
  height: '400px',
  borderRadius: '20px',
})

export const parentSideStyle = style({
  top: '180px',
  zIndex: 2,
  width: '200px',
  height: '400px',
  borderRadius: '20px',
  border: `5px solid ${colors.white}`,
})

export const parentNoticeStyle = style({
  left: '481px',
})

export const parentTodayStyle = style({
  left: '236px',
  zIndex: 3,
})

export const toastStyle = style({
  position: 'absolute',
  zIndex: 4,
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '14px 16px',
  backgroundColor: colors.white,
  borderRadius: '14px',
  boxShadow: cardShadow,
})

export const homeToastStyle = style({
  left: '37px',
  top: '497px',
})

export const aiToastStyle = style({
  left: '78px',
  top: '501px',
})

export const parentToastStyle = style({
  left: '72px',
  top: '557px',
})

export const toastIconStyle = style({
  width: '36px',
  height: '36px',
  flexShrink: 0,
  borderRadius: '14px',
  objectFit: 'cover',
  maxWidth: 'none',
})

export const aiBadgeStyle = style({
  width: '36px',
  height: '36px',
  flexShrink: 0,
  borderRadius: '10px',
  backgroundColor: colors.primary50,
  color: colors.primary500,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: '36px',
  letterSpacing: '-0.12px',
  textAlign: 'center',
})

export const toastCopyStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
})

export const toastTitleStyle = style({
  margin: 0,
  color: colors.gray900,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  whiteSpace: 'nowrap',
})

export const toastBodyStyle = style({
  margin: 0,
  color: colors.gray500,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  whiteSpace: 'nowrap',
})

export const titleStyle = style({
  position: 'absolute',
  top: '716px',
  left: '26px',
  width: '620px',
  margin: 0,
  color: colors.white,
  fontSize: '40px',
  fontWeight: 700,
  lineHeight: 1.3,
  letterSpacing: '-0.4px',
  textAlign: 'center',
})

export const titleLineStyle = style({
  display: 'block',
})

export const bodyStyle = style({
  position: 'absolute',
  top: '836px',
  left: '76px',
  width: '520px',
  margin: 0,
  color: copyColor,
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.16px',
  textAlign: 'center',
})

export const indicatorStyle = style({
  position: 'absolute',
  zIndex: 2,
  top: '912px',
  left: '312px',
  display: 'flex',
  gap: '6px',
})

export const indicatorDotStyle = style({
  position: 'relative',
  width: '6px',
  height: '6px',
  padding: 0,
  border: 'none',
  borderRadius: '3px',
  backgroundColor: 'rgba(255, 255, 255, 0.4)',
  cursor: 'pointer',
  transition: 'width 200ms ease, background-color 200ms ease',
  selectors: {
    '&::before': {
      content: '""',
      position: 'absolute',
      top: '-10px',
      right: '-3px',
      bottom: '-10px',
      left: '-3px',
    },
  },
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
})

export const indicatorActiveStyle = style({
  width: '24px',
  backgroundColor: colors.white,
})

export const aiCardStyle = style({
  position: 'absolute',
  left: '352px',
  top: '200px',
  zIndex: 2,
  width: '280px',
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  padding: '18px',
  backgroundColor: colors.white,
  borderRadius: '16px',
  boxShadow: cardShadow,
})

export const memoBoxStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  padding: '10px 12px',
  borderRadius: '10px',
  backgroundColor: colors.gray50,
})

export const memoLabelStyle = style({
  margin: 0,
  color: colors.gray500,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
})

export const memoTextStyle = style({
  margin: 0,
  color: colors.gray900,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
})

export const feedbackLabelStyle = style({
  margin: 0,
  color: colors.primary500,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
})

export const feedbackBoxStyle = style({
  padding: '10px 12px',
  borderRadius: '10px',
  backgroundColor: colors.primary50,
})

export const chipRowStyle = style({
  display: 'flex',
  gap: '6px',
})

export const chipStyle = style({
  padding: '3px 8px',
  borderRadius: '6px',
  backgroundColor: colors.gray50,
  color: colors.gray500,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
})
