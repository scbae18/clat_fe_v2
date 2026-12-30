import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'

export const dialog = style({
  overflow: 'hidden',
})

export const root = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  backgroundColor: colors.white,
})

export const hero = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '20px',
  width: '100%',
  height: '403px',
  padding: '28px 24px 8px',
  backgroundColor: colors.primary500,
  overflow: 'hidden',
  '@media': {
    [media.phone]: {
      height: '380px',
    },
  },
})

export const slideViewport = style({
  position: 'relative',
  width: '100%',
  flex: 1,
  minHeight: 0,
  overflow: 'hidden',
})

export const slidePage = style({
  position: 'absolute',
  inset: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '20px',
  width: '100%',
})

export const pager = style({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
})

export const dot = style({
  width: '6px',
  height: '6px',
  padding: 0,
  border: 'none',
  borderRadius: '999px',
  backgroundColor: colors.primary300,
  cursor: 'pointer',
})

export const dotActive = style({
  width: '20px',
  backgroundColor: colors.white,
})

export const heading = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '8px',
  textAlign: 'center',
})

export const eyebrow = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: '16px',
  letterSpacing: '-0.04em',
  color: colors.primary100,
})

export const title = style({
  margin: 0,
  fontSize: '24px',
  fontWeight: 700,
  lineHeight: '32px',
  letterSpacing: '-0.04em',
  color: colors.white,
})

export const visualSlot = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '233px',
  flexShrink: 0,
  '@media': {
    [media.phone]: {
      height: '210px',
    },
  },
})

export const illustration = style({
  position: 'relative',
  width: '352px',
  maxWidth: '100%',
  height: '233px',
  '@media': {
    [media.phone]: {
      transform: 'scale(0.9)',
      transformOrigin: 'center top',
      height: '210px',
    },
  },
})

export const backCard = style({
  position: 'absolute',
  left: '26px',
  top: '90px',
  width: '300px',
  height: '120px',
  borderRadius: '16px',
  backgroundColor: colors.primary200,
})

export const ticketWrap = style({
  position: 'absolute',
  left: '16.7px',
  top: '4px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '318.592px',
  height: '205.03px',
})

export const ticket = style({
  position: 'relative',
  width: '296px',
  height: '156px',
  transform: 'rotate(10deg)',
})

export const ticketBg = style({
  position: 'absolute',
  top: '-10.26%',
  right: '-9.46%',
  bottom: '-25.64%',
  left: '-9.46%',
  width: 'auto',
  height: 'auto',
  display: 'block',
})

export const ticketDash = style({
  position: 'absolute',
  left: '212px',
  top: '20px',
  width: 0,
  height: '116px',
  borderLeft: `2px dashed ${colors.gray100}`,
})

export const ticketBody = style({
  position: 'absolute',
  left: '20px',
  top: '18px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
})

export const ticketBrand = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: '16px',
  letterSpacing: '-0.04em',
  color: colors.primary500,
})

export const ticketGapSm = style({
  width: '1px',
  height: '4px',
})

export const ticketMonths = style({
  margin: 0,
  fontSize: '28px',
  fontWeight: 700,
  lineHeight: '40px',
  letterSpacing: '-0.04em',
  color: colors.gray900,
  whiteSpace: 'nowrap',
})

export const ticketCaption = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '16px',
  letterSpacing: '-0.04em',
  color: colors.gray600,
})

export const ticketGapLg = style({
  width: '1px',
  height: '16px',
})

export const ticketBenefit = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '4px',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: '16px',
  letterSpacing: '-0.04em',
  whiteSpace: 'nowrap',
})

export const ticketBenefitMuted = style({
  color: colors.gray600,
})

export const ticketBenefitBrand = style({
  color: colors.primary500,
})

export const ticketStub = style({
  position: 'absolute',
  left: '231px',
  top: '47px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '6px',
})

export const ticketCheck = style({
  width: '40px',
  height: '40px',
  display: 'block',
})

export const ticketStubLabel = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: '16px',
  letterSpacing: '-0.04em',
  color: colors.primary500,
  whiteSpace: 'nowrap',
})

export const sparkle = style({
  position: 'absolute',
  display: 'block',
})

export const sparkleA = style({
  left: '14px',
  top: '24px',
  width: '14px',
  height: '14px',
})

export const sparkleB = style({
  left: '326px',
  top: '18px',
  width: '10px',
  height: '10px',
})

export const sparkleC = style({
  left: '330px',
  top: '120px',
  width: '14px',
  height: '14px',
})

export const sparkleD = style({
  left: '8px',
  top: '150px',
  width: '8px',
  height: '8px',
})

export const steps = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  width: '100%',
  margin: 0,
  padding: '20px',
  borderRadius: '16px',
  backgroundColor: colors.white,
  listStyle: 'none',
})

export const step = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  width: '100%',
})

export const stepNum = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  width: '28px',
  height: '28px',
  borderRadius: '999px',
  backgroundColor: colors.primary500,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: '16px',
  letterSpacing: '-0.04em',
  color: colors.white,
})

export const stepText = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '4px',
  fontSize: '14px',
  lineHeight: '20px',
  letterSpacing: '-0.04em',
  whiteSpace: 'nowrap',
})

export const stepTextTight = style({
  gap: 0,
})

export const stepStrong = style({
  fontWeight: 700,
  color: colors.gray900,
})

export const stepMuted = style({
  fontWeight: 500,
  color: colors.gray700,
})

export const bottom = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '12px',
  width: '100%',
  padding: '20px 24px',
})

export const notice = style({
  width: '100%',
  padding: '12px 16px',
  borderRadius: '12px',
  backgroundColor: colors.warning50,
})

export const noticeText = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '16px',
  letterSpacing: '-0.04em',
  color: colors.gray700,
})

export const cta = style({
  height: '48px',
  borderRadius: '8px',
  fontWeight: 700,
  letterSpacing: '-0.04em',
})

export const neverShow = style({
  padding: '4px 0',
  border: 'none',
  background: 'transparent',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: '20px',
  letterSpacing: '-0.04em',
  color: colors.gray600,
  cursor: 'pointer',
})

export const closeButton = style({
  position: 'absolute',
  top: '20px',
  right: '20px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '24px',
  height: '24px',
  padding: 0,
  border: 'none',
  borderRadius: '8px',
  background: 'transparent',
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.12)',
    },
    '&:focus-visible': {
      outline: `2px solid ${colors.primary100}`,
      outlineOffset: '2px',
    },
  },
})

export const closeIcon = style({
  width: '24px',
  height: '24px',
  display: 'block',
})

export const phonePad = style({
  '@media': {
    [media.phone]: {
      paddingBottom: 'calc(20px + env(safe-area-inset-bottom, 0px))',
    },
  },
})
