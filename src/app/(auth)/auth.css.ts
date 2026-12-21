import { globalStyle, style } from '@vanilla-extract/css'
import { colors, hoverDim } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'

const kakaoYellow = '#FEE500'

export const pageStyle = style({
  display: 'flex',
  alignItems: 'stretch',
  minHeight: '100dvh',
  backgroundColor: colors.white,
})

export const mainStyle = style({
  flex: '1 1 auto',
  minWidth: 0,
  minHeight: '100dvh',
  display: 'flex',
  flexDirection: 'column',
  padding: '42px 48px 36px 64px',
  '@media': {
    [media.phone]: {
      paddingTop: 'calc(24px + env(safe-area-inset-top, 0px))',
      paddingRight: 'max(20px, env(safe-area-inset-right, 0px))',
      paddingBottom: 'calc(20px + env(safe-area-inset-bottom, 0px))',
      paddingLeft: 'max(20px, env(safe-area-inset-left, 0px))',
      wordBreak: 'keep-all',
      overflowWrap: 'break-word',
    },
  },
})

export const brandStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
})

export const logoStyle = style({
  width: '30px',
  height: '30px',
  flexShrink: 0,
})

export const brandNameStyle = style({
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '24px',
  fontWeight: 600,
  fontSynthesis: 'none',
  lineHeight: 1.4,
  letterSpacing: '-0.24px',
  color: colors.gray900,
})

export const formAreaStyle = style({
  flex: '1 1 auto',
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
})

export const formColumnStyle = style({
  width: '100%',
  maxWidth: '320px',
  margin: 'auto',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '14px',
  '@media': {
    [media.phone]: {
      marginTop: '28px',
      marginBottom: '8px',
    },
  },
})

export const panelStyle = style({
  flex: '0 0 672px',
  alignSelf: 'flex-start',
  position: 'sticky',
  top: '24px',
  width: '672px',
  height: 'calc(100dvh - 48px)',
  minHeight: '700px',
  margin: '24px 24px 24px 0',
  borderRadius: '24px',
  overflow: 'hidden',
  backgroundColor: colors.primary500,
  containerType: 'size',
  '@media': {
    'screen and (max-width: 1180px)': {
      display: 'none',
    },
  },
})

export const panelOrbTopStyle = style({
  position: 'absolute',
  width: '520px',
  height: '520px',
  borderRadius: '50%',
  backgroundColor: 'rgba(255, 255, 255, 0.06)',
  right: '-228px',
  top: '-180px',
})

export const panelOrbBottomStyle = style({
  position: 'absolute',
  width: '360px',
  height: '360px',
  borderRadius: '50%',
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  left: '-140px',
  bottom: '112px',
})

export const panelTileStyle = style({
  position: 'absolute',
  left: '72px',
  top: '150px',
  width: '64px',
  height: '64px',
  borderRadius: '12px',
  backgroundColor: 'rgba(255, 255, 255, 0.1)',
})

export const panelTileOutlineStyle = style({
  position: 'absolute',
  left: '96.75px',
  top: '174.75px',
  width: '62.5px',
  height: '62.5px',
  borderRadius: '11.25px',
  border: '1.5px solid rgba(255, 255, 255, 0.25)',
})

const panelDot = 'rgba(255, 255, 255, 0.35)'
const panelDotShadows = Array.from({ length: 4 }, (_, row) =>
  Array.from({ length: 6 }, (_, col) =>
    row === 0 && col === 0 ? null : `${col * 20}px ${row * 20}px 0 ${panelDot}`,
  ),
)
  .flat()
  .filter((shadow): shadow is string => shadow !== null)
  .join(', ')

export const panelDotsStyle = style({
  position: 'absolute',
  left: '40px',
  bottom: '97px',
  width: '5px',
  height: '5px',
  borderRadius: '50%',
  backgroundColor: panelDot,
  boxShadow: panelDotShadows,
})

export const legalStyle = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

globalStyle(`${legalStyle} a`, {
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      minHeight: '44px',
      padding: '0 4px',
    },
  },
})

export const headingStyle = style({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '8px',
  textAlign: 'center',
})

export const titleStyle = style({
  fontSize: '28px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const titleCompactStyle = style({
  fontSize: '20px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const subtitleStyle = style({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const spacerStyle = style({
  height: '6px',
})

export const socialButtonStyle = style({
  width: '100%',
  height: '46px',
  border: 'none',
  borderRadius: '10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
  padding: '0 16px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray900,
  selectors: {
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: 1,
      backgroundColor: colors.disabledBg,
      backgroundImage: 'none',
      color: colors.gray300,
    },
  },
})

export const kakaoButtonStyle = style({
  backgroundColor: kakaoYellow,
  selectors: {
    '&:hover:not(:disabled)': { backgroundImage: hoverDim[8] },
    '&:active:not(:disabled)': { backgroundImage: hoverDim[16] },
    '&:disabled': {
      backgroundColor: colors.disabledBg,
      backgroundImage: 'none',
    },
  },
})

export const googleButtonStyle = style({
  backgroundColor: colors.gray50,
  selectors: {
    '&:hover:not(:disabled)': { backgroundColor: colors.gray100 },
    '&:active:not(:disabled)': { backgroundColor: colors.gray200 },
    '&:disabled': {
      backgroundColor: colors.disabledBg,
    },
  },
})

export const kakaoIconStyle = style({
  width: '34px',
  height: '34px',
  flexShrink: 0,
  objectFit: 'cover',
  objectPosition: 'center',
})

export const googleMarkStyle = style({
  width: '33px',
  height: '33px',
  flexShrink: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '50%',
  backgroundColor: colors.white,
})

export const googleIconStyle = style({
  width: '19px',
  height: '19px',
  display: 'block',
})

export const dividerStyle = style({
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  color: colors.gray500,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
})

export const dividerLineStyle = style({
  flex: '1 1 auto',
  height: '1px',
  backgroundColor: colors.gray75,
})

export const formStyle = style({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: '14px',
})

export const fieldStyle = style({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: '8px',
})

globalStyle(`${fieldStyle} input`, {
  height: '44px',
  borderRadius: '8px',
  fontFamily: 'Pretendard, sans-serif',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray900,
  '@media': {
    [media.phone]: {
      height: '48px',
      fontSize: '16px',
      scrollMarginTop: '16px',
      scrollMarginBottom: '35vh',
    },
  },
})

export const labelStyle = style({
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const hintStyle = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const lineButtonStyle = style({
  width: '100%',
  height: '44px',
  borderRadius: '8px',
  border: `1px solid ${colors.gray100}`,
  backgroundColor: colors.white,
  color: colors.gray900,
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  cursor: 'pointer',
  selectors: {
    '&:hover:not(:disabled)': {
      backgroundColor: colors.gray50,
    },
    '&:disabled': {
      cursor: 'not-allowed',
      color: colors.gray300,
    },
  },
})

export const submitButtonStyle = style({
  selectors: {
    '&&&': {
      height: '46px',
      borderRadius: '8px',
      padding: '12px 20px',
      fontSize: '16px',
      fontWeight: 700,
      lineHeight: 1.4,
      letterSpacing: '-0.16px',
      color: colors.white,
      boxShadow: '0 10px 12px rgba(59, 82, 204, 0.28)',
    },
    '&&&:disabled': {
      boxShadow: 'none',
      color: colors.gray300,
    },
  },
})

export const footerStyle = style({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '6px',
})

export const footerLineStyle = style({
  display: 'flex',
  justifyContent: 'center',
  gap: '6px',
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
  '@media': {
    [media.phone]: {
      alignItems: 'center',
      flexWrap: 'wrap',
    },
  },
})

export const footerActionStyle = style({
  color: colors.primary500,
  fontWeight: 700,
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      minHeight: '44px',
      padding: '0 4px',
    },
  },
})

export const noticeStyle = style({
  width: '100%',
  textAlign: 'center',
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.error500,
  whiteSpace: 'pre-line',
})

export const joinedStyle = style({
  width: '100%',
  textAlign: 'center',
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
  whiteSpace: 'pre-line',
})

export const fieldErrorStyle = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.error500,
})

export const okStyle = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.success500,
})

export const consentListStyle = style({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
})

export const consentRowStyle = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '8px',
  color: colors.gray500,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  '@media': {
    [media.phone]: {
      minHeight: '44px',
      padding: '6px 0',
    },
  },
})

export const consentCheckStyle = style({
  appearance: 'none',
  width: '16px',
  height: '16px',
  marginTop: '2px',
  flexShrink: 0,
  borderRadius: '4px',
  border: `1.5px solid ${colors.gray200}`,
  backgroundColor: colors.white,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  cursor: 'pointer',
  selectors: {
    '&:checked': {
      backgroundColor: colors.primary500,
      borderColor: colors.primary500,
      backgroundImage:
        "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><path d='M3.5 8.2 6.4 11l6.1-6.2' fill='none' stroke='white' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/></svg>\")",
    },
  },
})

export const consentLinkStyle = style({
  color: colors.primary500,
  fontWeight: 700,
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      minHeight: '44px',
      padding: '0 2px',
    },
  },
})
