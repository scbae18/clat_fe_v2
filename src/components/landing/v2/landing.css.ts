import { globalStyle, keyframes, style, styleVariants } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'

const ink = '#1c1d26'
const muted = '#5b5c6e'
const line = '#e6e8ee'
const pad = 'max(20px, calc((100% - 980px) / 2))'
const pretendard = 'Pretendard, sans-serif'

const rise = keyframes({
  from: { opacity: 0, transform: 'translateY(18px)' },
  to: { opacity: 1, transform: 'translateY(0)' },
})

const floatY = keyframes({
  '0%, 100%': { transform: 'translateY(0)' },
  '50%': { transform: 'translateY(-8px)' },
})

const marqueeLeft = keyframes({
  from: { transform: 'translateX(0)' },
  to: { transform: 'translateX(-50%)' },
})

const marqueeRight = keyframes({
  from: { transform: 'translateX(-50%)' },
  to: { transform: 'translateX(0)' },
})

export const page = style({
  background: colors.white,
  color: ink,
  fontFamily: "'Noto Sans KR', Pretendard, sans-serif",
  overflowX: 'clip',
  '@media': {
    [media.phone]: {
      wordBreak: 'keep-all',
      overflowWrap: 'break-word',
    },
  },
})

export const header = style({
  position: 'sticky',
  top: 0,
  zIndex: 40,
  minHeight: 80,
  display: 'grid',
  gridTemplateColumns: '1fr auto 1fr',
  alignItems: 'center',
  paddingInline: pad,
  background: '#f2f4ff',
  transition: 'box-shadow 200ms ease, background 200ms ease',
  '@media': {
    [media.phone]: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      rowGap: 8,
      minHeight: 0,
      paddingTop: 'max(12px, env(safe-area-inset-top, 0px))',
      paddingBottom: 12,
    },
  },
})

export const headerScrolled = style({
  background: 'rgba(242, 244, 255, 0.92)',
  backdropFilter: 'blur(16px)',
  boxShadow: '0 8px 24px rgba(28, 33, 77, 0.06)',
})

export const logo = style({
  width: 91,
  height: 30,
  objectFit: 'contain',
  justifySelf: 'start',
})

export const nav = style({
  display: 'flex',
  gap: 40,
  alignItems: 'center',
  '@media': {
    '(max-width: 980px)': { display: 'none' },
  },
})

export const navLink = style({
  color: muted,
  fontSize: 15,
  fontWeight: 500,
  letterSpacing: '-0.075px',
  lineHeight: 1.5,
  whiteSpace: 'nowrap',
  transition: 'color 160ms ease',
  selectors: {
    '&:hover': { color: ink },
    '&:active': { color: ink },
  },
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      minHeight: 44,
    },
  },
})

export const headerActions = style({
  justifySelf: 'end',
  display: 'flex',
  gap: 8,
  alignItems: 'center',
  '@media': {
    [media.phone]: {
      marginLeft: 'auto',
    },
  },
})

export const loginBtn = style({
  height: 40,
  paddingInline: 20,
  borderRadius: 999,
  border: '1px solid #e4e6ec',
  background: colors.white,
  color: '#36374a',
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  display: 'inline-flex',
  alignItems: 'center',
  transition: 'transform 160ms ease',
  selectors: {
    '&:hover': { transform: 'translateY(-1px)' },
  },
  '@media': {
    [media.phone]: {
      height: 44,
      selectors: {
        '&:hover': { transform: 'none' },
        '&:active': { transform: 'none' },
      },
    },
  },
})

export const startBtn = style({
  height: 40,
  paddingInline: 20,
  borderRadius: 999,
  background: ink,
  color: colors.white,
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  display: 'inline-flex',
  alignItems: 'center',
  transition: 'transform 160ms ease',
  selectors: {
    '&:hover': { transform: 'translateY(-1px)' },
  },
  '@media': {
    [media.phone]: {
      height: 44,
      selectors: {
        '&:hover': { transform: 'none' },
        '&:active': { transform: 'none' },
      },
    },
  },
})

export const menuBtn = style({
  display: 'none',
  width: 40,
  height: 40,
  borderRadius: 999,
  border: '1px solid #e4e6ec',
  background: colors.white,
  marginRight: 8,
  '@media': {
    '(max-width: 980px)': { display: 'inline-flex', alignItems: 'center', justifyContent: 'center' },
    [media.phone]: { width: 44, height: 44 },
  },
})

export const menuIcon = style({
  width: 16,
  height: 10,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
})

export const menuBar = style({
  height: 1.5,
  background: ink,
  borderRadius: 2,
})

export const mobileNav = style({
  display: 'none',
  gridColumn: '1 / -1',
  '@media': {
    '(max-width: 980px)': {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      padding: '8px 20px 20px',
      background: '#f2f4ff',
      borderBottom: '1px solid #e4e6ec',
    },
    [media.phone]: { width: '100%', flexBasis: '100%' },
  },
})

export const hero = style({
  background: 'linear-gradient(180deg, #f2f4ff 0%, #e2e7ff 55%, #ffffff 100%)',
  paddingTop: 96,
})

export const heroCopy = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 28,
  textAlign: 'center',
  paddingInline: 24,
  animation: `${rise} 700ms ease both`,
})

export const heroTitle = style({
  fontSize: 96,
  fontWeight: 900,
  lineHeight: 1.18,
  letterSpacing: '-4.32px',
  color: ink,
  '@media': {
    '(max-width: 1100px)': { fontSize: 64, letterSpacing: '-2.4px' },
    '(max-width: 720px)': { fontSize: 40, letterSpacing: '-1.4px' },
  },
})

export const heroAccent = style({ color: colors.primary500 })

export const heroSub = style({
  fontFamily: pretendard,
  fontSize: 20,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.2px',
  color: '#5e5e5e',
  '@media': {
    '(max-width: 720px)': { fontSize: 16 },
  },
})

export const heroCtas = style({
  display: 'flex',
  gap: 12,
  paddingTop: 8,
  flexWrap: 'wrap',
  justifyContent: 'center',
})

export const primaryCta = style({
  height: 56,
  paddingInline: 30,
  borderRadius: 999,
  background: colors.primary500,
  color: colors.white,
  fontSize: 17,
  fontWeight: 700,
  letterSpacing: '-0.085px',
  display: 'inline-flex',
  alignItems: 'center',
  transition: 'transform 180ms ease, box-shadow 180ms ease',
  selectors: {
    '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 10px 24px rgba(59, 81, 204, 0.28)' },
  },
  '@media': {
    [media.phone]: {
      selectors: {
        '&:hover': { transform: 'none', boxShadow: 'none' },
        '&:active': { transform: 'none' },
      },
    },
  },
})

export const ghostCta = style({
  height: 56,
  paddingInline: 30,
  borderRadius: 999,
  background: colors.white,
  color: ink,
  fontSize: 17,
  fontWeight: 700,
  letterSpacing: '-0.085px',
  display: 'inline-flex',
  alignItems: 'center',
  transition: 'transform 180ms ease',
  selectors: {
    '&:hover': { transform: 'translateY(-2px)' },
  },
  '@media': {
    [media.phone]: {
      selectors: {
        '&:hover': { transform: 'none' },
        '&:active': { transform: 'none' },
      },
    },
  },
})

export const stage = style({
  marginTop: 73,
  height: 600,
  overflow: 'hidden',
  position: 'relative',
  '@media': {
    '(max-width: 1440px)': { height: 'calc(600px * (100vw / 1440))' },
    '(max-width: 760px)': { height: 280, marginTop: 40, paddingInline: 20 },
  },
})

export const stageInner = style({
  width: 1440,
  height: 600,
  margin: '0 auto',
  position: 'relative',
  '@media': {
    '(max-width: 1440px)': {
      transform: 'scale(calc(100vw / 1440))',
      transformOrigin: 'top center',
    },
    '(max-width: 760px)': {
      width: '100%',
      height: 280,
      transform: 'none',
    },
  },
})

export const browser = style({
  position: 'absolute',
  left: 160,
  top: 0,
  width: 1120,
  height: 760,
  background: colors.white,
  border: '1px solid #d9defa',
  borderRadius: 20,
  boxShadow: '0 30px 80px rgba(28, 41, 115, 0.16)',
  overflow: 'hidden',
  '@media': {
    '(max-width: 760px)': {
      position: 'relative',
      left: 0,
      width: '100%',
      height: 280,
      borderRadius: 16,
    },
  },
})

export const browserBar = style({
  height: 44,
  background: '#f6f7fb',
  display: 'flex',
  alignItems: 'center',
  paddingInline: 20,
  gap: 8,
  position: 'relative',
})

export const dot = style({ width: 11, height: 11, borderRadius: 99 })
export const dotRed = style({ background: '#ff5f57' })
export const dotYellow = style({ background: '#febc2e' })
export const dotGreen = style({ background: '#28c840' })

export const urlPill = style({
  position: 'absolute',
  left: '50%',
  transform: 'translateX(-50%)',
  width: 280,
  height: 26,
  borderRadius: 8,
  background: colors.white,
  color: '#94929f',
  fontSize: 12,
  fontWeight: 500,
  letterSpacing: '-0.06px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})

export const heroShot = style({
  width: '100%',
  height: 'calc(100% - 44px)',
  objectFit: 'cover',
  objectPosition: 'top center',
})

export const fade = style({
  position: 'absolute',
  left: 0,
  right: 0,
  bottom: 0,
  height: 220,
  background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, #ffffff 100%)',
  pointerEvents: 'none',
})

export const floatCard = style({
  position: 'absolute',
  background: colors.white,
  animation: `${floatY} 5.5s ease-in-out infinite`,
  '@media': {
    '(max-width: 760px)': { display: 'none' },
  },
})

export const reserve = style({
  left: 90,
  top: 420,
  width: 340,
  border: `1px solid ${colors.disabledBg}`,
  borderRadius: 16,
  padding: 20,
  boxShadow: '0 10px 12px rgba(20, 24, 60, 0.14)',
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
})

export const reserveHead = style({
  display: 'flex',
  alignItems: 'center',
  gap: 2,
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: '-0.18px',
  color: colors.gray900,
})

export const reserveClose = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  width: 24,
  height: 24,
  marginLeft: 'auto',
})

export const count = style({
  marginLeft: 6,
  background: colors.primary50,
  color: colors.primary500,
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: '-0.12px',
  borderRadius: 999,
  padding: '2px 8px',
})

export const reserveItem = style({
  display: 'flex',
  gap: 6,
  alignItems: 'center',
  padding: '14px 2px',
})

export const reserveClock = style({
  display: 'flex',
  alignItems: 'flex-start',
  flexShrink: 0,
  height: 37,
  padding: '1px 8px',
  borderRadius: 8,
})

export const reserveText = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
  flex: '1 1 auto',
  minWidth: 0,
})

export const reserveChevron = style({
  flexShrink: 0,
})

export const reserveTitle = style({
  fontSize: 14,
  fontWeight: 700,
  letterSpacing: '-0.14px',
  color: colors.gray900,
})

export const reserveMeta = style({
  display: 'flex',
  gap: 4,
  fontSize: 12,
  fontWeight: 500,
  letterSpacing: '-0.12px',
  color: colors.gray500,
})

export const reserveClass = style({ color: colors.primary400 })

export const todo = style({
  left: 1080,
  top: 150,
  width: 267,
  height: 108,
  border: '1px solid #e4e6ec',
  borderRadius: 14,
  padding: '18px 20px',
  boxShadow: '0 2px 8px rgba(28, 28, 38, 0.05)',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  animationDelay: '0.6s',
})

export const todoTop = style({
  display: 'flex',
  gap: 10,
  alignItems: 'flex-start',
})

export const checkbox = style({
  width: 16,
  height: 16,
  borderRadius: 4,
  border: '1.5px solid #c8cad6',
  flexShrink: 0,
  marginTop: 2,
})

export const todoText = style({
  fontSize: 14,
  fontWeight: 700,
  letterSpacing: '-0.14px',
  color: colors.gray900,
  lineHeight: 1.4,
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
})

export const classTag = style({
  alignSelf: 'flex-start',
  height: 23,
  paddingInline: 8,
  borderRadius: 4,
  border: '1px solid #eceef3',
  fontSize: 12,
  fontWeight: 500,
  color: '#5b5c72',
  display: 'inline-flex',
  alignItems: 'center',
})

export const section = style({
  paddingInline: pad,
  paddingBlock: 120,
})

export const quoteHead = style({
  display: 'flex',
  gap: 80,
  alignItems: 'flex-start',
  marginBottom: 56,
  '@media': {
    '(max-width: 900px)': { flexDirection: 'column', gap: 20 },
  },
})

export const quoteTitle = style({
  fontSize: 40,
  fontWeight: 700,
  lineHeight: 1.38,
  letterSpacing: '-0.8px',
  whiteSpace: 'nowrap',
  '@media': {
    '(max-width: 720px)': { fontSize: 32, whiteSpace: 'normal' },
  },
})

export const quoteLead = style({
  flex: 1,
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.16px',
  color: '#5c5f6d',
})

export const quoteGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: 20,
  position: 'relative',
  '@media': {
    '(max-width: 980px)': { gridTemplateColumns: '1fr 1fr' },
    '(max-width: 640px)': { gridTemplateColumns: '1fr' },
  },
})

export const quoteCard = style({
  background: '#f5f7fb',
  borderRadius: 24,
  minHeight: 229,
  padding: 32,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 28,
  transition: 'transform 220ms ease, box-shadow 220ms ease',
  selectors: {
    '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 16px 32px rgba(28, 33, 77, 0.06)' },
  },
})

export const quoteBody = style({
  fontSize: 18,
  fontWeight: 700,
  lineHeight: 1.5,
  letterSpacing: '-0.072px',
  color: '#1b1d27',
})

export const quoteTag = style({
  fontSize: 13,
  fontWeight: 700,
  lineHeight: 1.65,
  letterSpacing: '-0.052px',
  color: colors.primary500,
})

export const benefits = style({
  background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, #eef1ff 100%)',
  padding: '57px 0 120px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 56,
  overflow: 'hidden',
})

export const benefitHead = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 18,
  textAlign: 'center',
})

export const appIcon = style({
  width: 82,
  height: 82,
  borderRadius: 10,
  overflow: 'hidden',
  background: 'linear-gradient(136deg, #3b51cc 0%, #a3baed 122%)',
  boxShadow: '0 8px 11px rgba(59, 81, 204, 0.3)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})

export const benefitTitle = style({
  fontSize: 40,
  fontWeight: 700,
  lineHeight: 1.38,
  letterSpacing: '-0.8px',
  '@media': {
    '(max-width: 720px)': { fontSize: 32 },
  },
})

export const benefitRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 24,
  width: '100%',
  paddingInline: 20,
  '@media': {
    '(max-width: 1040px)': {
      flexDirection: 'column',
      alignItems: 'center',
    },
  },
})

export const ghostTicket = style({
  width: 273,
  height: 337,
  borderRadius: 24,
  background: colors.white,
  opacity: 0.45,
  boxShadow: '0 14px 36px rgba(28, 33, 77, 0.06)',
  flexShrink: 0,
  '@media': {
    '(max-width: 1100px)': { display: 'none' },
  },
})

export const benefitCard = style({
  width: 288,
  height: 356,
  borderRadius: 24,
  background: colors.white,
  boxShadow: '0 16px 40px rgba(28, 33, 77, 0.06)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  padding: 28,
  flexShrink: 0,
  transition: 'transform 240ms ease',
  selectors: {
    '&:hover': { transform: 'translateY(-8px)' },
  },
  '@media': {
    '(max-width: 1040px)': {
      width: 'min(360px, 100%)',
      height: 'auto',
    },
  },
})

export const benefitCardCenter = style({
  width: 320,
  height: 388,
  border: '1.5px solid rgba(59, 81, 204, 0.25)',
  boxShadow: '0 16px 40px rgba(28, 33, 77, 0.12)',
  '@media': {
    '(max-width: 1040px)': {
      width: 'min(360px, 100%)',
      height: 'auto',
    },
  },
})

export const benefitIcon = style({
  objectFit: 'contain',
  mixBlendMode: 'multiply',
})

export const benefitName = style({
  marginTop: 8,
  fontWeight: 700,
  lineHeight: 1.42,
  color: '#36374a',
  whiteSpace: 'pre-line',
  fontSize: 19,
  letterSpacing: '-0.095px',
})

export const benefitNameCenter = style({
  fontSize: 21,
  letterSpacing: '-0.105px',
})

export const benefitBody = style({
  marginTop: 8,
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: '#94929f',
  whiteSpace: 'pre-line',
})

export const why = style({
  paddingTop: 120,
  paddingBottom: 120,
  scrollMarginTop: 80,
})

export const whyIntro = style({
  paddingInline: 'max(20px, calc((100% - 980px) / 2))',
})

export const eyebrow = style({
  color: colors.primary500,
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 700,
  letterSpacing: '-0.14px',
  lineHeight: 1.4,
  marginBottom: 12,
})

export const whyLabel = style({
  color: colors.gray500,
})

export const whyTitle = style({
  fontFamily: pretendard,
  fontSize: 40,
  fontWeight: 700,
  lineHeight: 1.3,
  letterSpacing: '-0.4px',
  marginBottom: 32,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  '@media': {
    '(max-width: 720px)': { fontSize: 32 },
  },
})

export const tabs = style({
  display: 'flex',
  gap: 10,
  paddingInline: pad,
  overflowX: 'auto',
  marginBottom: 32,
})

export const tab = style({
  cursor: 'pointer',
  font: 'inherit',
  borderRadius: 999,
  border: `1px solid ${line}`,
  background: colors.white,
  color: muted,
  fontSize: 14,
  fontWeight: 500,
  letterSpacing: '-0.07px',
  lineHeight: 1.6,
  padding: '10px 20px',
  whiteSpace: 'nowrap',
  transition: 'background 180ms ease, color 180ms ease, border-color 180ms ease',
  '@media': {
    [media.phone]: { minHeight: 44 },
  },
})

export const tabOn = style({
  background: colors.primary500,
  color: colors.white,
  borderColor: colors.primary500,
  fontWeight: 700,
})

export const whyStage = style({
  position: 'relative',
  height: 480,
  overflow: 'hidden',
  '@media': {
    '(max-width: 1440px)': { height: 'calc(480 * 100vw / 1440)' },
    '(max-width: 760px)': { height: 'auto', overflow: 'visible', paddingInline: 20 },
  },
})

export const whyCanvas = style({
  width: 1440,
  height: 480,
  position: 'absolute',
  left: '50%',
  marginLeft: -720,
  top: 0,
  overflow: 'hidden',
  '@media': {
    '(max-width: 1440px)': {
      transform: 'scale(calc(100vw / 1440px))',
      transformOrigin: 'top center',
    },
    '(max-width: 760px)': {
      position: 'relative',
      left: 0,
      marginLeft: 0,
      width: '100%',
      height: 'auto',
      transform: 'none',
      overflow: 'visible',
    },
  },
})

export const peek = style({
  position: 'absolute',
  top: 40,
  width: 1000,
  height: 400,
  borderRadius: 24,
  background: '#e9ecf7',
  opacity: 0.4,
  overflow: 'hidden',
  '@media': {
    '(max-width: 760px)': { display: 'none' },
  },
})

export const peekLeft = style({ left: -810 })
export const peekRight = style({ left: 1250 })

export const peekImg = style({
  width: 980,
  height: 480,
  display: 'block',
  margin: '-40px auto 0',
})

export const whyCard = style({
  position: 'absolute',
  left: 230,
  top: 0,
  width: 980,
  height: 480,
  borderRadius: 24,
  overflow: 'hidden',
  '@media': {
    '(max-width: 760px)': {
      position: 'relative',
      left: 0,
      width: '100%',
      height: 'auto',
      borderRadius: 20,
    },
  },
})

export const whyImg = style({
  width: 980,
  height: 480,
  display: 'block',
  '@media': {
    '(max-width: 760px)': {
      width: '100%',
      height: 'auto',
    },
  },
})

export const arrow = style({
  position: 'absolute',
  top: 212,
  width: 48,
  height: 48,
  border: 'none',
  cursor: 'pointer',
  font: 'inherit',
  borderRadius: 99,
  background: colors.white,
  boxShadow: '0 6px 16px rgba(0, 0, 0, 0.1)',
  fontSize: 18,
  fontWeight: 700,
  color: ink,
  zIndex: 2,
  transition: 'transform 160ms ease',
  selectors: {
    '&:hover': { transform: 'scale(1.06)' },
  },
  '@media': {
    '(max-width: 760px)': {
      top: '50%',
      marginTop: -24,
    },
  },
})

export const arrowLeft = style({
  left: 172,
  '@media': {
    '(max-width: 760px)': { left: 8 },
  },
})
export const arrowRight = style({
  left: 1220,
  '@media': {
    '(max-width: 760px)': { left: 'auto', right: 8 },
  },
})

export const caption = style({
  marginTop: 32,
  paddingInline: pad,
  display: 'flex',
  justifyContent: 'space-between',
  gap: 24,
  alignItems: 'flex-start',
  '@media': {
    '(max-width: 800px)': { flexDirection: 'column' },
  },
})

export const captionTitle = style({
  fontFamily: pretendard,
  fontSize: 28,
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.28px',
})

export const dots = style({
  display: 'flex',
  gap: 6,
  marginTop: 12,
  alignItems: 'center',
})

export const dotIdle = style({
  width: 6,
  height: 6,
  borderRadius: 99,
  background: '#d5d8e0',
})

export const dotActive = style({
  width: 20,
  height: 6,
  borderRadius: 99,
  background: colors.primary500,
})

export const captionBody = style({
  width: 520,
  maxWidth: '100%',
  fontSize: 16,
  fontWeight: 500,
  lineHeight: 1.6,
  letterSpacing: '-0.08px',
  color: muted,
  whiteSpace: 'pre-line',
  textAlign: 'left',
})

export const forTeachers = style({
  background: '#f6f7fb',
  paddingInline: pad,
  paddingBlock: 120,
})

export const centerTitle = style({
  textAlign: 'center',
  fontSize: 40,
  fontWeight: 700,
  lineHeight: 1.38,
  letterSpacing: '-0.8px',
  '@media': {
    '(max-width: 800px)': { fontSize: 30 },
  },
})

export const centerSub = style({
  marginTop: 20,
  textAlign: 'center',
  fontSize: 16,
  fontWeight: 500,
  lineHeight: 1.6,
  letterSpacing: '-0.08px',
  color: muted,
})

export const laptopStage = style({
  position: 'relative',
  height: 460,
  maxWidth: 980,
  margin: '56px auto 0',
  '@media': {
    '(max-width: 980px)': { height: 'auto', display: 'flex', flexDirection: 'column', gap: 16 },
  },
})

export const laptop = style({
  position: 'absolute',
  left: '50%',
  top: 23,
  width: 706,
  transform: 'translateX(-50%)',
  zIndex: 1,
  '@media': {
    '(max-width: 980px)': { position: 'relative', left: 0, top: 0, transform: 'none', width: '100%' },
  },
})

export const lid = style({
  width: 630,
  maxWidth: '90%',
  margin: '0 auto',
  background: '#1e1f28',
  borderRadius: 22,
  padding: 16,
  boxShadow: '0 27px 54px rgba(28, 42, 140, 0.18)',
})

export const lidScreen = style({
  width: '100%',
  aspectRatio: '598 / 359',
  objectFit: 'cover',
  objectPosition: 'top center',
  borderRadius: 5,
  display: 'block',
})

export const base = style({
  width: '100%',
  height: 22,
  marginTop: -2,
  borderRadius: '4px 4px 36px 36px',
  background: 'linear-gradient(180deg, #e3e5ec, #c5c9d6)',
  position: 'relative',
})

export const notch = style({
  position: 'absolute',
  left: '50%',
  top: 0,
  transform: 'translateX(-50%)',
  width: 101,
  height: 7,
  borderRadius: 5,
  background: '#aeb3c2',
})

export const featureCol = style({
  position: 'absolute',
  top: 80,
  display: 'flex',
  flexDirection: 'column',
  gap: 20,
  width: 320,
  zIndex: 2,
  '@media': {
    '(max-width: 980px)': { position: 'relative', top: 0, width: '100%' },
  },
})

export const featureLeft = style({
  left: -20,
  '@media': { '(max-width: 980px)': { left: 0 } },
})
export const featureRight = style({
  right: -20,
  top: 130,
  '@media': { '(max-width: 980px)': { right: 'auto', left: 0, top: 0 } },
})

export const featureCard = style({
  display: 'flex',
  alignItems: 'center',
  gap: 16,
  width: '100%',
  padding: '18px 24px 18px 22px',
  borderRadius: 24,
  background: 'rgba(255,255,255,0.8)',
  border: '1.5px solid white',
  boxShadow: '0 16px 40px rgba(28, 42, 140, 0.12)',
  backdropFilter: 'blur(10px)',
  transition: 'transform 200ms ease',
  selectors: {
    '&:hover': { transform: 'translateY(-4px)' },
  },
})

export const glyphBox = style({
  width: 44,
  height: 44,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
})

export const featureName = style({
  fontFamily: pretendard,
  fontSize: 20,
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.2px',
  color: colors.primary500,
})

export const featureDesc = style({
  fontSize: 15,
  fontWeight: 500,
  lineHeight: 1.6,
  letterSpacing: '-0.075px',
  color: ink,
})

export const audienceTitle = style({
  textAlign: 'center',
  fontSize: 40,
  fontWeight: 700,
  lineHeight: 1.38,
  letterSpacing: '-0.8px',
  marginBottom: 56,
  '@media': {
    '(max-width: 800px)': { fontSize: 30 },
  },
})

export const capsules = style({
  maxWidth: 980,
  margin: '0 auto',
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 16,
  '@media': {
    '(max-width: 860px)': { gridTemplateColumns: '1fr' },
  },
})

export const capsule = style({
  minHeight: 152,
  borderRadius: 999,
  display: 'flex',
  alignItems: 'center',
  gap: 24,
  padding: '30px 40px 30px 36px',
  '@media': {
    '(max-width: 640px)': { borderRadius: 28, padding: 24 },
  },
})

export const capsuleOn = style({
  background: 'linear-gradient(90deg, #2b3db0, #4e66ec)',
  color: colors.white,
})

export const capsuleOff = style({
  background: '#f5f6f9',
  border: '1px solid #e9ebf0',
  color: '#36374a',
})

export const role = style({
  width: 92,
  height: 92,
  borderRadius: 99,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.16px',
})

export const roleOn = style({ background: 'rgba(255,255,255,0.15)', color: colors.white })
export const roleOff = style({ background: colors.white, color: colors.primary500 })

export const points = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
})

export const point = style({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.16px',
})

export const pricing = style({
  background: 'linear-gradient(180deg, #ffffff 0%, #eef1ff 100%)',
  paddingInline: pad,
  paddingBlock: 120,
  textAlign: 'center',
  scrollMarginTop: 80,
})

export const toggle = style({
  margin: '40px auto',
  width: 'fit-content',
  display: 'flex',
  gap: 4,
  padding: 5,
  borderRadius: 999,
  border: `1px solid ${line}`,
  background: colors.white,
})

export const toggleBtn = style({
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  fontFamily: pretendard,
  borderRadius: 999,
  padding: '10px 24px',
  fontSize: 16,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.16px',
  color: muted,
  '@media': {
    [media.phone]: { minHeight: 44 },
  },
})

export const toggleOn = style({
  background: colors.primary500,
  color: colors.white,
  fontWeight: 700,
})

export const pricingTitle = style({
  textAlign: 'center',
  fontFamily: pretendard,
  fontSize: 40,
  fontWeight: 700,
  lineHeight: 1.3,
  letterSpacing: '-0.4px',
  '@media': {
    '(max-width: 800px)': { fontSize: 30 },
  },
})

export const planBar = style({
  width: 'min(1136px, calc(100vw - 40px))',
  marginLeft: 'calc((100% - min(1136px, 100vw - 40px)) / 2)',
  display: 'grid',
  gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
  gap: 0,
  textAlign: 'left',
  background: colors.white,
  border: `1px solid ${line}`,
  borderRadius: 24,
  padding: 8,
  boxShadow: '0 14px 36px rgba(28, 42, 140, 0.08)',
  '@media': {
    '(max-width: 860px)': {
      width: '100%',
      marginLeft: 0,
      gridTemplateColumns: '1fr',
    },
  },
})

export const plan = style({
  boxSizing: 'border-box',
  minHeight: 440,
  background: 'transparent',
  borderRight: `1px solid ${line}`,
  borderRadius: 0,
  padding: '30px 20px 32px 28px',
  display: 'flex',
  flexDirection: 'column',
  fontFamily: pretendard,
  color: colors.gray900,
  selectors: {
    '&:last-child': { borderRight: 'none', borderBottom: 'none' },
  },
  '@media': {
    '(max-width: 860px)': {
      borderRight: 'none',
      borderBottom: `1px solid ${line}`,
    },
  },
})

export const planFeatured = style({
  background: colors.primary100,
  border: `2px solid ${colors.primary500}`,
  borderRadius: 24,
  boxShadow: '0 14px 36px rgba(45, 63, 193, 0.18)',
  padding: '28px 24px 24px',
})

export const planHead = style({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: 8,
  minHeight: 31,
})

export const planName = style({
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 700,
  letterSpacing: '-0.16px',
  color: colors.gray700,
  lineHeight: 1.4,
})

export const planBadge = style({
  flexShrink: 0,
  marginTop: 4,
  background: colors.primary200,
  color: colors.primary500,
  borderRadius: 999,
  padding: '3px 8px',
  fontSize: 12,
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
})

export const planPrice = style({
  marginTop: 18,
  display: 'flex',
  alignItems: 'baseline',
  gap: 4,
  whiteSpace: 'nowrap',
})

export const planAmount = style({
  fontSize: 30,
  fontWeight: 700,
  letterSpacing: '-0.9px',
  lineHeight: 1.28,
  color: colors.gray900,
})

export const planUnit = style({
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 500,
  letterSpacing: '-0.14px',
  lineHeight: 1.4,
  color: colors.gray500,
})

globalStyle(`${planFeatured} ${planName}`, { color: colors.primary600 })
globalStyle(`${planFeatured} ${planAmount}`, { color: colors.primary600 })
globalStyle(`${planFeatured} ${planUnit}`, { color: colors.primary400 })

export const planNote = style({
  minHeight: 17,
  marginTop: 6,
  fontSize: 12,
  fontWeight: 500,
  letterSpacing: '-0.12px',
  lineHeight: 1.4,
  color: colors.primary500,
})

export const planCta = style({
  marginTop: 16,
  height: 36,
  borderRadius: 6,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 14,
  fontWeight: 600,
  '@media': {
    [media.phone]: { height: 44 },
  },
  letterSpacing: '-0.14px',
  lineHeight: 1.4,
  textDecoration: 'none',
})

export const planCtaFree = style({
  background: colors.white,
  border: `1px solid ${colors.gray100}`,
  color: colors.gray700,
})

export const planCtaSolid = style({
  background: colors.primary500,
  border: `1px solid ${colors.primary500}`,
  color: colors.white,
})

export const planCtaOutline = style({
  background: colors.white,
  border: `1px solid ${colors.primary500}`,
  color: colors.primary500,
})

export const planRule = style({
  marginTop: 20,
  height: 1,
  border: 'none',
  background: colors.gray100,
})

export const planFeatures = style({
  margin: '21px 0 0',
  padding: 0,
  listStyle: 'none',
  display: 'flex',
  flexDirection: 'column',
  gap: 18,
})

export const planFeature = style({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  fontSize: 14,
  fontWeight: 700,
  letterSpacing: '-0.14px',
  lineHeight: 1.4,
  color: colors.gray900,
})

export const planFeatureMuted = style({
  fontWeight: 500,
  color: colors.gray500,
})

export const reviews = style({ paddingTop: 120, paddingBottom: 120 })

export const reviewKicker = style({
  textAlign: 'center',
  color: colors.primary500,
  fontSize: 14,
  fontWeight: 700,
  letterSpacing: '-0.056px',
})

export const reviewTitle = style({
  marginTop: 14,
  textAlign: 'center',
  fontSize: 40,
  fontWeight: 700,
  lineHeight: 1.38,
  letterSpacing: '-0.8px',
  '@media': {
    '(max-width: 720px)': { fontSize: 30 },
  },
})

export const reviewSub = style({
  marginTop: 14,
  textAlign: 'center',
  fontSize: 16,
  fontWeight: 500,
  lineHeight: 1.6,
  color: '#6b6e7b',
  letterSpacing: '-0.064px',
})

export const marqueeWrap = style({
  position: 'relative',
  marginTop: 56,
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  gap: 20,
})

export const marqueeFade = style({
  position: 'absolute',
  top: 0,
  bottom: 0,
  width: 200,
  zIndex: 1,
  pointerEvents: 'none',
  '@media': {
    '(max-width: 720px)': { width: 40 },
  },
})

export const fadeLeft = style({
  left: 0,
  background: 'linear-gradient(90deg, #ffffff, rgba(255,255,255,0))',
})

export const fadeRight = style({
  right: 0,
  background: 'linear-gradient(270deg, #ffffff, rgba(255,255,255,0))',
})

export const marqueeTrack = style({
  display: 'flex',
  gap: 20,
  width: 'max-content',
  animation: `${marqueeLeft} 48s linear infinite`,
})

export const marqueeTrackReverse = style({
  animationName: marqueeRight,
})

export const reviewCard = style({
  width: 440,
  minHeight: 190,
  height: 'auto',
  borderRadius: 18,
  background: '#f7f7f9',
  padding: '26px 28px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  flexShrink: 0,
  '@media': {
    '(max-width: 520px)': { width: 300, minHeight: 210 },
  },
})

export const reviewQuote = style({
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.16px',
  color: '#16181f',
})

export const author = style({ display: 'flex', gap: 12, alignItems: 'center' })

export const avatar = styleVariants({
  ink: {
    width: 36,
    height: 36,
    borderRadius: 18,
    background: '#16181f',
    color: '#d6f36b',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: pretendard,
    fontSize: 14,
    fontWeight: 700,
    lineHeight: 1.4,
    letterSpacing: '-0.14px',
  },
  blue: {
    width: 36,
    height: 36,
    borderRadius: 18,
    background: colors.primary500,
    color: colors.white,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: pretendard,
    fontSize: 14,
    fontWeight: 700,
    lineHeight: 1.4,
    letterSpacing: '-0.14px',
  },
})

export const authorName = styleVariants({
  ink: { fontSize: 15, fontWeight: 700, letterSpacing: '-0.06px', color: '#16181f' },
  blue: { fontSize: 15, fontWeight: 700, letterSpacing: '-0.06px', color: colors.primary500 },
})

export const authorRole = style({
  marginTop: 2,
  fontSize: 13,
  fontWeight: 500,
  color: '#9a9ca6',
  letterSpacing: '-0.052px',
})

export const faq = style({
  scrollMarginTop: 80,
  paddingInline: pad,
  paddingBlock: 120,
  display: 'flex',
  gap: 80,
  alignItems: 'flex-start',
  '@media': {
    '(max-width: 900px)': { flexDirection: 'column', gap: 40 },
  },
})

export const faqSide = style({ width: 340, flexShrink: 0, maxWidth: '100%' })

export const faqTitle = style({
  marginTop: 14,
  fontFamily: pretendard,
  fontSize: 40,
  fontWeight: 700,
  lineHeight: 1.3,
  letterSpacing: '-0.4px',
})

export const faqLead = style({
  marginTop: 14,
  fontSize: 16,
  fontWeight: 500,
  lineHeight: 1.65,
  letterSpacing: '-0.08px',
  color: muted,
})

export const channels = style({
  display: 'flex',
  gap: 8,
  marginTop: 28,
  flexWrap: 'wrap',
})

export const kakaoBtn = style({
  height: 48,
  paddingLeft: 20,
  paddingRight: 22,
  borderRadius: 99,
  background: '#fee500',
  color: '#191919',
  fontSize: 15,
  fontWeight: 700,
  letterSpacing: '-0.06px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
})

export const instaBtn = style({
  height: 48,
  paddingLeft: 20,
  paddingRight: 22,
  borderRadius: 99,
  background: colors.white,
  border: '1px solid #dcdfe8',
  color: '#1a1c2b',
  fontSize: 15,
  fontWeight: 700,
  letterSpacing: '-0.06px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
})

export const faqList = style({ flex: 1, minWidth: 0, width: '100%' })

export const faqTabs = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 8,
  marginBottom: 8,
})

export const faqTab = style({
  minHeight: 40,
  paddingInline: 14,
  borderRadius: 99,
  border: `1px solid ${line}`,
  background: colors.white,
  color: ink,
  font: 'inherit',
  fontSize: 14,
  fontWeight: 700,
  letterSpacing: '-0.04px',
  cursor: 'pointer',
  transition: 'background 180ms ease, color 180ms ease, border-color 180ms ease',
  '@media': {
    [media.phone]: { minHeight: 44 },
  },
})

export const faqTabOn = style({
  background: colors.primary500,
  borderColor: colors.primary500,
  color: colors.white,
})

export const faqItem = style({
  borderTop: '1px solid rgba(0,0,0,0.12)',
  paddingBlock: 28,
})

export const faqQ = style({
  width: '100%',
  display: 'flex',
  justifyContent: 'space-between',
  gap: 16,
  textAlign: 'left',
  background: 'transparent',
  border: 'none',
  cursor: 'pointer',
  font: 'inherit',
  fontSize: 22,
  fontWeight: 700,
  lineHeight: 1.55,
  letterSpacing: '-0.11px',
  color: ink,
  '@media': {
    '(max-width: 720px)': { fontSize: 18 },
    [media.phone]: { minHeight: 44 },
  },
})

export const faqSign = style({
  fontSize: 24,
  fontWeight: 500,
  lineHeight: 1.55,
  flexShrink: 0,
})

export const faqAnswer = style({
  marginTop: 12,
})

export const faqA = style({
  fontSize: 17,
  fontWeight: 500,
  lineHeight: 1.55,
  letterSpacing: '-0.085px',
  color: '#5e5e5e',
})

export const faqTableWrap = style({
  marginTop: 16,
  overflowX: 'auto',
})

export const faqTable = style({
  width: '100%',
  minWidth: 520,
  borderCollapse: 'collapse',
  fontSize: 14,
  lineHeight: 1.45,
  color: '#5e5e5e',
})

export const faqTh = style({
  textAlign: 'left',
  fontWeight: 700,
  padding: '8px 10px',
  borderBottom: `1px solid ${line}`,
  color: ink,
  whiteSpace: 'nowrap',
})

export const faqTd = style({
  padding: '8px 10px',
  borderBottom: '1px solid rgba(0,0,0,0.08)',
  verticalAlign: 'top',
  whiteSpace: 'nowrap',
})

export const split = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  '@media': {
    '(max-width: 800px)': { gridTemplateColumns: '1fr' },
  },
})

export const splitBlue = style({
  background: colors.primary500,
  color: colors.white,
  textAlign: 'center',
  padding: '110px 32px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 18,
})

export const splitDark = style({
  background: ink,
  color: colors.white,
  textAlign: 'center',
  padding: '133px 32px 110px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 18,
  '@media': {
    '(max-width: 800px)': { paddingTop: 110 },
  },
})

export const splitTitle = style({
  fontSize: 36,
  fontWeight: 700,
  lineHeight: 1.35,
  letterSpacing: '-0.72px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  '@media': {
    '(max-width: 720px)': { fontSize: 28 },
  },
})

export const splitBody = style({
  fontSize: 15,
  fontWeight: 500,
  lineHeight: 1.7,
  letterSpacing: '-0.075px',
  color: 'rgba(255,255,255,0.75)',
})

export const splitBtnLight = style({
  marginTop: 0,
  padding: '13px 28px',
  borderRadius: 999,
  background: colors.white,
  color: colors.primary500,
  fontSize: 15,
  fontWeight: 700,
  letterSpacing: '-0.075px',
  lineHeight: 1.6,
})

export const splitBtnDark = style({
  padding: '13px 28px',
  borderRadius: 999,
  background: colors.white,
  color: ink,
  fontSize: 15,
  fontWeight: 700,
  letterSpacing: '-0.075px',
  lineHeight: 1.6,
})

export const footer = style({
  borderTop: '1px solid #e4e6ec',
  padding: '48px max(20px, calc((100% - 980px) / 2)) 56px',
  display: 'flex',
  justifyContent: 'space-between',
  gap: 32,
  alignItems: 'flex-start',
  '@media': {
    '(max-width: 800px)': { flexDirection: 'column' },
    [media.phone]: {
      paddingBottom: 'max(56px, calc(32px + env(safe-area-inset-bottom, 0px)))',
    },
  },
})

export const footerLogo = style({
  width: 79,
  height: 26,
  objectFit: 'contain',
})

export const footerTag = style({
  marginTop: 14,
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: '#94929f',
})

export const footerCopy = style({
  marginTop: 14,
  fontSize: 13,
  fontWeight: 400,
  lineHeight: 1.55,
  letterSpacing: '-0.065px',
  color: '#94929f',
})

export const footerBiz = style({
  marginTop: 18,
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
  maxWidth: 460,
  fontStyle: 'normal',
  fontSize: 13,
  fontWeight: 400,
  lineHeight: 1.6,
  letterSpacing: '-0.065px',
  color: '#94929f',
})

export const footerLinks = style({
  display: 'flex',
  gap: 28,
  flexWrap: 'wrap',
  fontFamily: pretendard,
  fontSize: 14,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: muted,
  fontWeight: 500,
})

export const footerStrong = style({ fontWeight: 700 })

globalStyle(`${footerLinks} a`, {
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      minHeight: '44px',
    },
  },
})

globalStyle(`${footerBiz} a`, {
  color: 'inherit',
  textDecoration: 'underline',
  textUnderlineOffset: '2px',
})
