import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'

export const pageStyle = style({
  minHeight: '100dvh',
  backgroundColor: colors.background,
  padding: '40px 64px 56px',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  '@media': {
    [media.phone]: {
      padding: '56px 20px 24px',
      alignItems: 'center',
    },
  },
})

export const topBarStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  width: '100%',
  '@media': {
    [media.phone]: {
      gap: '8px',
    },
  },
})

export const classClusterStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
})

export const classPillStyle = style({
  backgroundColor: colors.primary100,
  color: colors.primary500,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  padding: '6px 12px',
  borderRadius: '8px',
  '@media': {
    [media.phone]: {
      fontSize: '12px',
      padding: '4px 10px',
    },
  },
})

export const dateTitleStyle = style({
  margin: 0,
  fontSize: '20px',
  fontWeight: 600,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
  '@media': {
    [media.phone]: {
      display: 'none',
    },
  },
})

export const spacerStyle = style({
  flex: '1 1 0',
  minWidth: 0,
})

export const timerWrapStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  '@media': {
    [media.phone]: {
      display: 'none',
    },
  },
})

export const timerLabelStyle = style({
  margin: 0,
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray700,
})

export const timerValueStyle = style({
  margin: 0,
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.primary500,
})

export const mobileTimerStyle = style({
  display: 'none',
  margin: 0,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray700,
  '@media': {
    [media.phone]: {
      display: 'block',
    },
  },
})

export const closeBtnStyle = style({
  height: '36px',
  padding: '8px 12px',
  border: 'none',
  borderRadius: '6px',
  backgroundColor: colors.gray50,
  color: colors.gray700,
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  cursor: 'pointer',
  '@media': {
    [media.phone]: {
      display: 'none',
    },
  },
})

export const mobileCloseStyle = style({
  display: 'none',
  border: 'none',
  background: 'none',
  padding: 0,
  color: colors.gray500,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  cursor: 'pointer',
  '@media': {
    [media.phone]: {
      display: 'block',
    },
  },
})

export const bodyStyle = style({
  flex: '1 1 0',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '96px',
  width: '100%',
  minHeight: 0,
  '@media': {
    [media.phone]: {
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-start',
      gap: 0,
    },
  },
})

export const leftStyle = style({
  width: '560px',
  maxWidth: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
  '@media': {
    [media.phone]: {
      width: '100%',
      alignItems: 'center',
      gap: 0,
      paddingTop: '40px',
    },
  },
})

export const headingWrapStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  '@media': {
    [media.phone]: {
      alignItems: 'center',
      textAlign: 'center',
      gap: '8px',
    },
  },
})

export const headingStyle = style({
  margin: 0,
  fontSize: '40px',
  fontWeight: 700,
  lineHeight: '130%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
  '@media': {
    [media.phone]: {
      fontSize: '28px',
      lineHeight: '140%',
    },
  },
})

export const headingSubStyle = style({
  margin: 0,
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray700,
  '@media': {
    [media.phone]: {
      fontSize: '14px',
    },
  },
})

export const boxesRowStyle = style({
  display: 'flex',
  gap: '16px',
  width: '100%',
  overflow: 'visible',
  '@media': {
    [media.phone]: {
      width: 'auto',
      gap: '12px',
      marginTop: '28px',
    },
  },
})

export const boxBaseStyle = style({
  flex: '1 1 0',
  height: '124px',
  borderRadius: '16px',
  backgroundColor: colors.white,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxSizing: 'border-box',
  fontSize: '40px',
  fontWeight: 700,
  lineHeight: '130%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
  transformOrigin: '50% 50%',
  '@media': {
    [media.phone]: {
      flex: '0 0 64px',
      width: '64px',
      height: '80px',
      borderRadius: '12px',
      fontSize: '28px',
      lineHeight: '140%',
    },
  },
})

export const digitPopStyle = style({
  display: 'inline-flex',
  transformOrigin: '50% 50%',
})

export const boxIdleStyle = style({
  border: `1.5px solid ${colors.gray100}`,
})

export const boxActiveStyle = style({
  border: `2px solid ${colors.primary500}`,
})

export const boxFilledStyle = style({
  border: `1.5px solid ${colors.primary500}`,
})

export const boxSuccessStyle = style({
  border: `1.5px solid ${colors.success500}`,
})

export const boxErrorStyle = style({
  backgroundColor: colors.error50,
  border: `2px solid ${colors.error500}`,
  color: colors.error500,
})

export const errorBlockStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  '@media': {
    [media.phone]: {
      alignItems: 'center',
      textAlign: 'center',
      gap: '2px',
      paddingTop: '16px',
    },
  },
})

export const errorTitleStyle = style({
  margin: 0,
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.error500,
  '@media': {
    [media.phone]: {
      fontSize: '14px',
    },
  },
})

export const errorSubStyle = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray700,
  '@media': {
    [media.phone]: {
      fontSize: '12px',
    },
  },
})

export const errorDesktopCopyStyle = style({
  '@media': {
    [media.phone]: {
      display: 'none',
    },
  },
})

export const errorMobileCopyStyle = style({
  display: 'none',
  '@media': {
    [media.phone]: {
      display: 'inline',
    },
  },
})

export const recentCardStyle = style({
  width: '100%',
  backgroundColor: colors.white,
  border: `1px solid ${colors.disabledBg}`,
  borderRadius: '16px',
  padding: '24px',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  '@media': {
    [media.phone]: {
      display: 'none',
    },
  },
})

export const recentTitleRowStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  width: '100%',
})

export const recentTitleStyle = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const countsRowStyle = style({
  display: 'flex',
  gap: '12px',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
})

export const countPresentStyle = style({ color: colors.success500 })
export const countLateStyle = style({ color: colors.warning500 })
export const countUncheckedStyle = style({ color: colors.gray500 })

export const recentRowStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '4px 0',
  width: '100%',
})

export const recentNameStyle = style({
  margin: 0,
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const recentTimeStyle = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const badgePresentStyle = style({
  backgroundColor: colors.success50,
  color: colors.success500,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  padding: '2px 8px',
  borderRadius: '6px',
})

export const badgeLateStyle = style({
  backgroundColor: colors.warning50,
  color: colors.warning500,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  padding: '2px 8px',
  borderRadius: '6px',
})

export const mobileRecentStyle = style({
  display: 'none',
  paddingTop: '16px',
  gap: '6px',
  alignItems: 'center',
  fontSize: '12px',
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  '@media': {
    [media.phone]: {
      display: 'flex',
    },
  },
})

export const mobileRecentLabelStyle = style({
  margin: 0,
  fontWeight: 500,
  color: colors.gray500,
})

export const mobileRecentValueStyle = style({
  margin: 0,
  fontWeight: 700,
  color: colors.gray700,
})

export const keypadCardStyle = style({
  backgroundColor: colors.white,
  border: `1px solid ${colors.disabledBg}`,
  borderRadius: '24px',
  padding: '28px',
  boxShadow: '0px 8px 24px 0px #1f29590f',
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  '@media': {
    [media.phone]: {
      width: '100%',
      marginTop: 'auto',
      backgroundColor: 'transparent',
      border: 'none',
      borderRadius: 0,
      padding: 0,
      boxShadow: 'none',
      gap: '8px',
    },
  },
})

export const keypadRowStyle = style({
  display: 'flex',
  gap: '12px',
  '@media': {
    [media.phone]: {
      width: '100%',
      gap: '8px',
    },
  },
})

export const keyStyle = style({
  width: '136px',
  height: '96px',
  border: 'none',
  borderRadius: '16px',
  backgroundColor: colors.gray50,
  color: colors.gray900,
  fontSize: '40px',
  fontWeight: 700,
  lineHeight: '130%',
  letterSpacing: '-0.01em',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transformOrigin: '50% 50%',
  '@media': {
    [media.phone]: {
      flex: '1 1 0',
      width: 'auto',
      height: '64px',
      borderRadius: '14px',
      backgroundColor: colors.white,
      border: `1px solid ${colors.disabledBg}`,
      fontSize: '28px',
      lineHeight: '140%',
    },
  },
})

export const keyGhostStyle = style({
  backgroundColor: colors.white,
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '140%',
  color: colors.gray700,
  '@media': {
    [media.phone]: {
      backgroundColor: colors.background,
      border: 'none',
      fontSize: '14px',
    },
  },
})

export const hintStyle = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray500,
  '@media': {
    [media.phone]: {
      display: 'none',
    },
  },
})

export const overlayStyle = style({
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(54, 55, 68, 0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 40,
  '@media': {
    [media.phone]: {
      alignItems: 'flex-end',
    },
  },
})

export const successOverlayStyle = style({
  alignItems: 'center',
  backgroundColor: 'transparent',
})

export const successDimStyle = style({
  position: 'absolute',
  inset: 0,
  backgroundColor: 'rgba(54, 55, 68, 0.5)',
  zIndex: 0,
})

export const pickModalStyle = style({
  width: '560px',
  maxWidth: 'calc(100vw - 32px)',
  backgroundColor: colors.white,
  borderRadius: '24px',
  padding: '48px 40px 40px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '24px',
  boxSizing: 'border-box',
  '@media': {
    [media.phone]: {
      width: '100%',
      maxWidth: '100%',
      borderRadius: '24px 24px 0 0',
      padding: '28px 20px 32px',
      alignItems: 'stretch',
      gap: '20px',
    },
  },
})

export const pickTitleStyle = style({
  margin: 0,
  fontSize: '24px',
  fontWeight: 600,
  lineHeight: '130%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
  textAlign: 'center',
  '@media': {
    [media.phone]: {
      fontSize: '20px',
      lineHeight: '140%',
      textAlign: 'left',
    },
  },
})

export const pickSubStyle = style({
  margin: 0,
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray700,
  textAlign: 'center',
  '@media': {
    [media.phone]: {
      fontSize: '14px',
      textAlign: 'left',
    },
  },
})

export const pickTextWrapStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  alignItems: 'center',
  '@media': {
    [media.phone]: {
      alignItems: 'flex-start',
      gap: '4px',
    },
  },
})

export const pickNamesStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  width: '100%',
  '@media': {
    [media.phone]: {
      gap: '10px',
    },
  },
})

export const pickNameBtnStyle = style({
  width: '100%',
  border: `1.5px solid ${colors.gray100}`,
  backgroundColor: colors.white,
  borderRadius: '16px',
  padding: '22px 24px',
  fontSize: '24px',
  fontWeight: 600,
  lineHeight: '130%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
  cursor: 'pointer',
  '@media': {
    [media.phone]: {
      borderRadius: '14px',
      padding: '18px 16px',
      fontSize: '18px',
      fontWeight: 700,
      lineHeight: '140%',
    },
  },
})

export const retryBtnStyle = style({
  border: 'none',
  background: 'none',
  padding: 0,
  fontSize: '16px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray700,
  cursor: 'pointer',
  '@media': {
    [media.phone]: {
      width: '100%',
      textAlign: 'center',
      fontSize: '14px',
    },
  },
})

export const successModalStyle = style({
  position: 'relative',
  zIndex: 1,
  width: '560px',
  maxWidth: 'calc(100vw - 32px)',
  backgroundColor: colors.white,
  borderRadius: '24px',
  padding: '48px 40px 40px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '24px',
  boxSizing: 'border-box',
  '@media': {
    [media.phone]: {
      width: '320px',
      borderRadius: '20px',
      padding: '36px 24px 32px',
      gap: '16px',
    },
  },
})

export const successTitleStyle = style({
  margin: 0,
  fontSize: '24px',
  fontWeight: 600,
  lineHeight: '130%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
  textAlign: 'center',
  '@media': {
    [media.phone]: {
      fontSize: '20px',
      lineHeight: '140%',
    },
  },
})

export const successMetaStyle = style({
  margin: 0,
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray700,
  textAlign: 'center',
  '@media': {
    [media.phone]: {
      fontSize: '14px',
      color: colors.gray600,
    },
  },
})

export const successHintStyle = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray300,
  textAlign: 'center',
  '@media': {
    [media.phone]: {
      fontSize: '12px',
    },
  },
})

export const successTextWrapStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  alignItems: 'center',
  '@media': {
    [media.phone]: {
      gap: '6px',
    },
  },
})

export const backspaceIconStyle = style({
  display: 'flex',
  width: '32px',
  height: '32px',
  '@media': {
    [media.phone]: {
      display: 'none',
    },
  },
})

export const backspaceMobileIconStyle = style({
  display: 'none',
  width: '26px',
  height: '26px',
  '@media': {
    [media.phone]: {
      display: 'flex',
    },
  },
})

export const successIconStyle = style({
  width: '72px',
  height: '72px',
})

export const successIconMotionStyle = style({
  width: '72px',
  height: '72px',
  transformOrigin: '50% 50%',
})
