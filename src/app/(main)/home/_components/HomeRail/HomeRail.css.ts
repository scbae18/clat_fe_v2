import { style } from '@vanilla-extract/css'
import { colors, hoverDim } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'
import { zIndex } from '@/styles/tokens/zIndex'

const line = '#EDEDF2'

const wide = 'screen and (min-width: 1280px)'

export const rail = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  minWidth: 0,
  paddingTop: '18px',
  '@media': {
    [wide]: {
      flex: '0 0 calc(25% + 33px)',
      width: 'calc(25% + 33px)',
      marginTop: '-48px',
      marginRight: '-48px',
      marginLeft: 'auto',
      gap: '17px',
      background: colors.white,
      borderLeft: `1px solid ${colors.gray100}`,
      paddingTop: '52px',
      paddingBottom: '52px',
      paddingLeft: 0,
      paddingRight: 0,
      overflow: 'visible',
      transition: 'flex-basis 0.2s ease, width 0.2s ease',
      selectors: {
        '&[data-collapsed="true"]': {
          flex: '0 0 56px',
          width: '56px',
          background: colors.white,
          borderLeft: `1px solid ${line}`,
          paddingBottom: '24px',
          zIndex: 2,
        },
      },
    },
  },
})

export const clip = style({
  minWidth: 0,
  width: '100%',
  '@media': {
    [wide]: {
      overflow: 'hidden',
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
      width: 'calc(25cqw + 32px)',
      flexShrink: 0,
      boxSizing: 'border-box',
      paddingLeft: '14px',
      paddingRight: '14px',
      opacity: 1,
      transition: 'opacity 0.2s ease',
      selectors: {
        [`${rail}[data-collapsed="true"] &`]: {
          display: 'flex',
          opacity: 0,
          pointerEvents: 'none',
        },
      },
    },
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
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
  borderRadius: '8px',
  selectors: {
    '&:hover': {
      background: colors.gray50,
    },
    '&:active': {
      background: colors.gray100,
    },
  },
  '@media': {
    [media.phone]: {
      width: '44px',
      height: '44px',
    },
    [wide]: {
      selectors: {
        [`${rail}[data-collapsed="true"] &`]: {
          alignSelf: 'center',
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          color: colors.gray900,
        },
        [`${rail}[data-collapsed="true"] &:hover, ${rail}[data-collapsed="true"] &:focus-visible`]: {
          background: colors.gray50,
        },
      },
    },
  },
})

export const head = style({
  position: 'relative',
  display: 'flex',
  flexShrink: 0,
  alignItems: 'flex-start',
  '@media': {
    [wide]: {
      paddingLeft: '14px',
      selectors: {
        [`${rail}[data-collapsed="true"] &`]: {
          position: 'sticky',
          top: '52px',
          zIndex: 2,
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '40px',
          paddingLeft: 0,
        },
      },
    },
  },
})

export const iconRail = style({
  display: 'none',
  '@media': {
    [wide]: {
      selectors: {
        [`${rail}[data-collapsed="true"] &`]: {
          position: 'absolute',
          top: 'calc(100% + 8px)',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          width: '40px',
        },
      },
    },
  },
})

export const railDivider = style({
  display: 'block',
  width: '24px',
  height: '1px',
  background: line,
  flexShrink: 0,
})

export const railIcon = style({
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '40px',
  height: '40px',
  padding: 0,
  border: 'none',
  borderRadius: '10px',
  background: 'transparent',
  color: colors.gray900,
  textDecoration: 'none',
  cursor: 'pointer',
  flexShrink: 0,
  selectors: {
    '&:hover': {
      background: colors.gray50,
    },
    '&:focus-visible': {
      outline: `2px solid ${colors.primary500}`,
      outlineOffset: '2px',
      background: colors.gray50,
    },
  },
})

export const railTip = style({
  position: 'absolute',
  right: 'calc(100% + 8px)',
  top: '50%',
  zIndex: zIndex.tooltip,
  padding: '8px 12px',
  borderRadius: '8px',
  background: colors.gray900,
  color: colors.white,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  whiteSpace: 'nowrap',
  pointerEvents: 'none',
  opacity: 0,
  visibility: 'hidden',
  transform: 'translateY(-50%)',
  selectors: {
    [`${railIcon}:hover &, ${railIcon}:focus-visible &`]: {
      opacity: 1,
      visibility: 'visible',
    },
  },
})

const blockBase = {
  display: 'flex',
  flexDirection: 'column',
} as const

export const newsBlock = style({
  ...blockBase,
  gap: '11px',
})

export const igBlock = style({
  ...blockBase,
  gap: '15px',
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
  gap: '5px',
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
          transition: 'width 350ms ease-out, background-color 350ms ease-out',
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
      selectors: {
        '&::after': {
          transition: 'none',
        },
      },
    },
  },
  transition: 'width 350ms ease-out, background-color 350ms ease-out',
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
  transition: 'transform 350ms ease-in-out',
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
  background: colors.warning50,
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
  marginTop: '7px',
  maxWidth: '126px',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray900,
})

export const bannerArt = style({
  position: 'absolute',
  right: '13px',
  top: '32px',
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
  padding: '0 24px',
  cursor: 'pointer',
  color: colors.gray900,
  selectors: {
    '&[data-tone="kakao"]': { background: '#FEE501', height: '79px' },
    '&[data-tone="ask"]': { background: colors.primary400, color: colors.white, height: '94px' },
    '&[data-tone="kakao"]:hover': {
      backgroundImage: hoverDim[8],
    },
    '&[data-tone="kakao"]:active': {
      backgroundImage: hoverDim[16],
    },
    '&[data-tone="ask"]:hover': {
      backgroundImage: hoverDim[8],
    },
    '&[data-tone="ask"]:active': {
      backgroundImage: hoverDim[16],
    },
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
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray900,
  selectors: {
    [`${contactCard}[data-tone="ask"] &`]: { color: colors.primary400 },
  },
})

export const posts = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '12px',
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
  padding: '0 8px',
  gap: '4px',
})

export const thumbCopy = style({
  position: 'absolute',
  left: '10px',
  right: '10px',
  bottom: '22px',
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
  margin: '10px 0 0',
  lineHeight: 1.4,
  letterSpacing: '-0.36px',
})
