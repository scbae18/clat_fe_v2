import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'

const wide = 'screen and (min-width: 1280px)'

export const rail = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  minWidth: 0,
  paddingTop: '18px',
  '@media': {
    [wide]: {
      flex: '0 0 calc(344px + 48px)',
      width: 'calc(344px + 48px)',
      marginTop: '-48px',
      marginRight: '-48px',
      marginLeft: 'auto',
      background: colors.white,
      borderLeft: `1px solid ${colors.gray100}`,
      paddingTop: '66px',
      paddingLeft: '14px',
      paddingRight: '62px',
      overflow: 'hidden',
      transition: 'flex-basis 0.2s ease, width 0.2s ease, margin 0.2s ease, padding 0.2s ease, background-color 0.01s linear, border-color 0.01s linear',
      selectors: {
        '&[data-collapsed="true"]': {
          flex: '0 0 25px',
          width: '25px',
          marginTop: 0,
          gap: 0,
          background: 'transparent',
          borderLeftColor: 'transparent',
          paddingTop: '18px',
          paddingLeft: 0,
          paddingRight: 0,
          transition: 'flex-basis 0.2s ease, width 0.2s ease, margin 0.2s ease, padding 0.2s ease, background-color 0.01s linear 0.2s, border-color 0.01s linear 0.2s',
        },
      },
    },
  },
})

export const railBody = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '48px',
  minWidth: 0,
  selectors: {
    [`${rail}[data-collapsed="true"] &`]: {
      display: 'none',
    },
  },
  '@media': {
    [wide]: {
      width: '315px',
      flexShrink: 0,
      transition: 'visibility 0s linear',
      selectors: {
        [`${rail}[data-collapsed="true"] &`]: {
          display: 'flex',
          visibility: 'hidden',
          transition: 'visibility 0s linear 0.2s',
        },
      },
    },
  },
})

export const collapse = style({
  alignSelf: 'flex-start',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '24px',
  height: '24px',
  padding: 0,
  border: 'none',
  background: 'transparent',
  color: colors.gray500,
  cursor: 'pointer',
  flexShrink: 0,
  '@media': {
    [media.phone]: {
      width: '44px',
      height: '44px',
    },
  },
})

export const block = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
})

export const blockHead = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
})

export const heading = style({
  margin: 0,
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  color: colors.gray900,
})

export const linkHeading = style({
  margin: 0,
  padding: 0,
  border: 'none',
  background: 'transparent',
  color: colors.gray900,
  cursor: 'pointer',
  textAlign: 'left',
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
})

export const dots = style({
  display: 'flex',
  gap: '6px',
})

export const dot = style({
  width: '6px',
  height: '6px',
  borderRadius: '3px',
  border: 'none',
  padding: 0,
  background: colors.gray200,
  cursor: 'pointer',
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '44px',
      height: '44px',
      background: 'transparent',
      selectors: {
        '&::after': {
          content: '""',
          width: '6px',
          height: '6px',
          borderRadius: '3px',
          background: colors.gray200,
        },
        '&[data-active="true"]': {
          width: '44px',
          background: 'transparent',
        },
        '&[data-active="true"]::after': {
          width: '20px',
          background: colors.gray500,
        },
      },
    },
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
  transition: 'width 220ms ease, background-color 220ms ease',
  selectors: {
    '&[data-active="true"]': {
      width: '20px',
      background: colors.gray500,
    },
  },
})

export const viewport = style({
  overflow: 'hidden',
  width: '100%',
  borderRadius: '12px',
})

export const track = style({
  display: 'flex',
  width: '100%',
  transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
  selectors: {
    '&[data-index="1"]': { transform: 'translateX(-100%)' },
    '&[data-index="2"]': { transform: 'translateX(-200%)' },
  },
})

export const banner = style({
  position: 'relative',
  flex: '0 0 100%',
  boxSizing: 'border-box',
  minWidth: 0,
  height: '120px',
  width: '100%',
  border: 'none',
  background: '#FFF8ED',
  textAlign: 'left',
  padding: '16px',
  cursor: 'pointer',
  overflow: 'hidden',
})

export const bannerTag = style({
  display: 'block',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: '#AA783C',
})

export const bannerTitle = style({
  display: 'block',
  marginTop: '8px',
  maxWidth: '190px',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray900,
})

export const bannerArt = style({
  position: 'absolute',
  right: '16px',
  top: '24px',
  width: '74px',
  height: '68px',
})

export const muted = style({
  ...fontStyles.bodyMd,
  color: colors.gray500,
  margin: 0,
})

export const faqBlock = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '15px',
})

export const faq = style({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '13px',
  width: '100%',
})

export const faqItem = style({
  width: '100%',
  border: 'none',
  background: 'transparent',
  padding: 0,
  display: 'flex',
  gap: '10px',
  alignItems: 'center',
  textAlign: 'left',
  cursor: 'pointer',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray700,
  whiteSpace: 'normal',
  selectors: {
    '&[data-kind="guide"]': { gap: '11px' },
  },
})

export const faqLine = style({
  display: 'block',
  height: '1px',
  width: '100%',
  background: colors.gray100,
})

export const q = style({
  color: colors.primary500,
  fontWeight: 700,
  fontSize: '12px',
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  flexShrink: 0,
})

export const guide = style({
  color: colors.primary500,
  fontWeight: 700,
  fontSize: '12px',
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  flexShrink: 0,
})

export const contact = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
})

export const contactCard = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '16px',
  width: '100%',
  textAlign: 'left',
  textDecoration: 'none',
  border: 'none',
  borderRadius: '16px',
  padding: '24px',
  cursor: 'pointer',
  color: colors.gray900,
  selectors: {
    '&[data-tone="kakao"]': { background: '#FEE501' },
    '&[data-tone="ask"]': { background: colors.primary400, color: colors.white },
  },
})

export const contactTitle = style({
  display: 'block',
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
})

export const contactBody = style({
  display: 'block',
  marginTop: '6px',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
})

export const arrow = style({
  width: '36px',
  height: '36px',
  borderRadius: '999px',
  background: colors.white,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  fontSize: '14px',
  fontWeight: 600,
  color: colors.gray900,
  selectors: {
    [`${contactCard}[data-tone="ask"] &`]: { color: colors.primary400 },
  },
})

export const posts = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '17px',
})

export const post = style({
  minWidth: 0,
})

export const thumb = style({
  position: 'relative',
  height: '178px',
  borderRadius: '7px',
  overflow: 'hidden',
  background: '#14162A',
  color: colors.white,
})

export const thumbPhoto = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '70%',
  objectFit: 'cover',
  opacity: 0.55,
})

export const thumbShade = style({
  position: 'absolute',
  inset: 0,
  background: 'linear-gradient(180deg, rgba(20, 22, 42, 0.1) 0%, rgba(20, 22, 42, 0.92) 55%, #14162A 100%)',
})

export const thumbPlain = style({
  background: colors.primary500,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  padding: '16px',
  gap: '8px',
})

export const thumbCopy = style({
  position: 'absolute',
  left: '10px',
  right: '10px',
  bottom: '16px',
  margin: 0,
  fontSize: '13px',
  fontWeight: 900,
  lineHeight: 1.22,
  letterSpacing: '-0.4px',
  selectors: {
    [`${thumbPlain} &`]: {
      position: 'static',
      fontSize: '14px',
      fontWeight: 700,
      lineHeight: 1.2,
    },
  },
})

export const thumbAccent = style({
  color: '#D1F26B',
})

export const thumbBadge = style({
  fontSize: '10px',
  fontWeight: 700,
  lineHeight: 1.4,
  color: colors.white,
  background: colors.primary400,
  border: '1px solid #000',
  borderRadius: '2px',
  padding: '1px 4px',
})

export const postTitle = style({
  fontSize: '14px',
  fontWeight: 500,
  letterSpacing: '-0.42px',
  color: colors.gray900,
  margin: '10px 0 0',
  lineHeight: 1.4,
})

export const postMeta = style({
  ...fontStyles.labelSm,
  color: colors.gray500,
  margin: '4px 0 0',
})
