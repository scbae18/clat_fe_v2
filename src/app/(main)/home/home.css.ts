import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'

const figmaWide = 'screen and (min-width: 1280px)'

export const pageStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '36px',
  '@media': {
    [media.phone]: {
      gap: '20px',
      wordBreak: 'keep-all',
      overflowWrap: 'break-word',
    },
    [figmaWide]: {
      width: 'calc(100% + 96px)',
      marginLeft: '-48px',
      marginRight: '-48px',
    },
  },
})

export const billingNoticeStyle = style({
  background: colors.gray50,
  border: `1px solid ${colors.gray200}`,
  borderRadius: '20px',
  padding: '16px 20px',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

export const billingNoticeTextStyle = style({
  ...fontStyles.bodyMd,
  color: colors.gray900,
  lineHeight: '1.5',
})

export const billingNoticeLinkStyle = style({
  color: colors.primary500,
  ...fontStyles.bodyMd,
})

export const bannerStyle = style({
  background: `radial-gradient(circle at right center, ${colors.primary400} 0%, transparent 75%), ${colors.primary100}`,
  borderRadius: '20px',
  padding: '32px 32px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  overflow: 'hidden',
  position: 'relative',
  minHeight: '160px',
  '@media': {
    [media.phone]: {
      flexDirection: 'column',
      alignItems: 'flex-start',
      padding: '24px 20px',
      minHeight: 'auto',
    },
  },
})

export const bannerContentStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  zIndex: 1,
})

export const bannerSubtitleStyle = style({
  fontSize: '24px',
  fontWeight: 700,
  letterSpacing: '-0.05em',
  color: colors.gray700,
  '@media': {
    [media.tablet]: {
      fontSize: '20px',
    },
    [media.phone]: {
      fontSize: '18px',
    },
  },
})

export const bannerTitleStyle = style({
  fontSize: '52px',
  fontWeight: 800,
  letterSpacing: '-0.05em',
  color: colors.primary500,
  lineHeight: 1.15,
  '@media': {
    [media.tablet]: {
      fontSize: '40px',
    },
    [media.phone]: {
      fontSize: '32px',
    },
  },
})

export const bannerLogoWrapStyle = style({
  overflow: 'hidden',
  height: '24px',
  width: '120px',
  '@media': {
    [media.phone]: {
      display: 'none',
    },
  },
})

export const bannerLogoStyle = style({
  height: '16px',
  width: 'auto',
  marginLeft: '3px',
})

export const bannerIllustWrapStyle = style({
  position: 'absolute',
  right: '-140px',
  bottom: '-110px',
  display: 'flex',
  '@media': {
    [media.tablet]: {
      right: '-80px',
      bottom: '-80px',
      transform: 'scale(0.75)',
      transformOrigin: 'right bottom',
    },
    [media.phone]: {
      display: 'none',
    },
  },
})

export const bannerIllustStyle = style({
  objectFit: 'contain',
  objectPosition: 'right bottom',
})

export const sectionHeaderStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  marginBottom: '16px',
  color: colors.gray900,
})

export const sectionTitleStyle = style({
  ...fontStyles.headingMd,
  fontWeight: 700,
  letterSpacing: '-0.03em',
  color: colors.gray900,
})

export const cardGridStyle = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '16px',
  '@media': {
    [media.phone]: {
      gridTemplateColumns: '1fr',
    },
  },
})

export const betaCardStyle = style({
  background: colors.primary100,
  borderRadius: '20px',
  padding: '28px 32px',
  overflow: 'hidden',
  minHeight: '200px',
  position: 'relative',
  '@media': {
    [media.phone]: {
      padding: '20px',
      minHeight: '160px',
    },
  },
})

export const inviteCardStyle = style({
  background: colors.primary500,
  borderRadius: '20px',
  padding: '28px 32px',
  overflow: 'hidden',
  minHeight: '200px',
  position: 'relative',
  '@media': {
    [media.phone]: {
      padding: '20px',
      minHeight: '160px',
    },
  },
})

export const cardContentStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  zIndex: 1,
  position: 'relative',
})

export const cardTagStyle = style({
  display: 'inline-flex',
  background: colors.primary200,
  borderRadius: '100px',
  padding: '4px 12px',
  ...fontStyles.titleSm,
  letterSpacing: '-0.03em',
  color: colors.primary400,
  width: 'fit-content',
})

export const cardTagInvertStyle = style({
  display: 'inline-flex',
  background: 'transparent',
  border: `1px solid ${colors.primary100}`,
  borderRadius: '100px',
  padding: '4px 12px',
  ...fontStyles.titleSm,
  letterSpacing: '-0.03em',
  color: colors.primary100,
  width: 'fit-content',
})

export const cardTitleStyle = style({
  fontSize: fontStyles.headingLg.fontSize,
  fontWeight: 700,
  letterSpacing: '-0.05em',
  color: colors.gray900,
  lineHeight: '1.3',
})

export const cardTitleInvertStyle = style({
  fontSize: fontStyles.headingLg.fontSize,
  fontWeight: 700,
  letterSpacing: '-0.05em',
  color: colors.white,
  lineHeight: '1.3',
})

export const cardDescStyle = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 600,
  letterSpacing: '-0.03em',
  color: colors.gray700,
})

export const inviteButtonStyle = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '20px',
  background: colors.white,
  border: 'none',
  borderRadius: '100px',
  padding: '8px 16px',
  fontSize: fontStyles.bodyLg.fontSize,
  fontWeight: 700,
  letterSpacing: '-0.03em',
  color: colors.primary500,
  cursor: 'pointer',
  width: 'fit-content',
  textDecoration: 'none',
  transition: 'background 0.15s, opacity 0.15s',
  selectors: {
    '&:hover': {
      background: colors.primary50,
    },
    '&:active': {
      opacity: 0.8,
    },
  },
})

export const cardImageWrapStyle = style({
  position: 'absolute',
  right: -100,
  bottom: -120,
  '@media': {
    [media.phone]: {
      display: 'none',
    },
  },
})

export const cardImageStyle = style({
  objectFit: 'contain',
})

export const guideCardLinkStyle = style({
  display: 'block',
  textDecoration: 'none',
  color: 'inherit',
  transition: 'transform 0.15s ease, box-shadow 0.15s ease',
  selectors: {
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: `0 8px 24px ${colors.primary400}2e`,
    },
    '&:focus-visible': {
      outline: `2px solid ${colors.primary500}`,
      outlineOffset: '2px',
    },
  },
})

export const guideCardIconWrapStyle = style({
  position: 'absolute',
  right: '24px',
  top: '24px',
  opacity: 0.35,
  pointerEvents: 'none',
})

export const guideCardIconLightStyle = style({
  color: colors.primary400,
})

export const guideCardIconAccentStyle = style({
  color: colors.primary100,
})

export const board = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 17fr) minmax(0, 824fr) minmax(0, 15fr) minmax(0, 344fr)',
  alignItems: 'start',
  '@media': {
    [media.tablet]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const column = style({
  gridColumn: '2',
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  minWidth: 0,
  '@media': {
    [media.tablet]: {
      gridColumn: 'auto',
    },
  },
})

export const hero = style({
  marginBottom: '8px',
})

export const heroDate = style({
  margin: 0,
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  color: colors.gray500,
})

export const heroTitle = style({
  margin: '6px 0 0',
  fontSize: '40px',
  fontWeight: 700,
  lineHeight: 1.3,
  letterSpacing: '-0.4px',
  color: colors.gray900,
  '@media': {
    [media.phone]: {
      fontSize: '28px',
    },
  },
})

export const heroCount = style({
  color: colors.primary500,
})

export const chipRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
  marginTop: '16px',
})

export const chip = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  height: '42px',
  padding: '0 14px 0 12px',
  borderRadius: '999px',
  border: `1px solid ${colors.gray75}`,
  background: colors.white,
  color: colors.gray900,
  textDecoration: 'none',
  ...fontStyles.bodyMd,
  fontWeight: 600,
})

export const card = style({
  background: colors.white,
  border: `1px solid ${colors.gray75}`,
  borderRadius: '20px',
  padding: '20px',
})

export const cardTitle = style({
  ...fontStyles.headingSm,
  color: colors.gray900,
  margin: 0,
})

export const cardMeta = style({
  ...fontStyles.labelSm,
  color: colors.gray500,
  margin: '4px 0 0',
})
