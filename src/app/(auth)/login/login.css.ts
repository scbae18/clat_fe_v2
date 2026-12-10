import { globalStyle, style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'

export const containerStyle = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
  minHeight: '100dvh',
  padding: '24px 0',
  paddingTop: 'calc(24px + env(safe-area-inset-top, 0px))',
  paddingBottom: 'calc(24px + env(safe-area-inset-bottom, 0px))',
  backgroundColor: colors.background,
  '@media': {
    [media.phone]: {
      alignItems: 'flex-start',
      paddingLeft: 'max(0px, env(safe-area-inset-left, 0px))',
      paddingRight: 'max(0px, env(safe-area-inset-right, 0px))',
      wordBreak: 'keep-all',
      overflowWrap: 'break-word',
    },
  },
})

export const loginBoxStyle = style({
  width: '100%',
  maxWidth: '400px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '0 20px',
})

export const logoSectionStyle = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '40px',
  marginBottom: '60px',
  '@media': {
    [media.phone]: {
      gap: '20px',
      marginBottom: '32px',
      marginTop: '24px',
    },
  },
})

export const formStyle = style({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
})

globalStyle(`${formStyle} input`, {
  '@media': {
    [media.phone]: {
      fontSize: '16px',
      scrollMarginTop: '16px',
      scrollMarginBottom: '35vh',
    },
  },
})

export const submitButtonStyle = style({
  marginTop: '24px',
})

export const footerLinkStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  marginTop: '24px',
})

export const footerLinkAnchorStyle = style({
  textDecoration: 'none',
  cursor: 'pointer',
  color: 'inherit',
  background: 'none',
  border: 'none',
  padding: 0,
})

export const socialRowWrapStyle = style({
  marginTop: '28px',
})

export const dividerStyle = style({
  width: 1,
  height: 16,
  backgroundColor: colors.gray300,
})

export const noticeStyle = style({
  whiteSpace: 'pre-line',
  marginTop: '16px',
})

export const logoMarkStyle = style({
  height: 80,
  width: 'auto',
})

export const consentListStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
})

export const consentRowStyle = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '8px',
  color: colors.gray700,
  fontSize: '14px',
  lineHeight: '1.45',
})

export const consentLinkStyle = style({
  color: colors.primary500,
  textDecoration: 'underline',
})