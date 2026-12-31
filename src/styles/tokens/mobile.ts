import type { StyleRule } from '@vanilla-extract/css'
import { colors } from './colors'

/** 모바일 디자인(Figma) 공통 토큰 */
export const mobileColors = {
  surface: '#FFFFFF',
  surfaceSoft: '#FFFFFFFA',
  page: colors.background,
  divider: colors.disabledBg,
  border: colors.gray100,
  borderStrong: colors.gray300,
  title: colors.gray900,
  body: colors.gray700,
  sub: colors.gray600,
  placeholder: colors.gray500,
  disabled: colors.gray300,
  dim: 'rgba(54, 55, 68, 0.5)',
  glass: 'rgba(255, 255, 255, 0.82)',
  glassBrand: `${colors.primary500}CC`,
  absent: '#F08C8C',
  bar: '#FFFFFFE6',
  glassPanel: '#FFFFFFB8',
  glassBorder: '#FFFFFFD9',
  kakaoBg: '#C9DBEA',
  kakaoYellow: '#FEE500',
} as const

export const mobileShadow = {
  card: '0 4px 12px #1A1F400F',
  cardSoft: '0 4px 16px #1A1F400F',
  raised: '0 8px 24px #1A1F401A',
  news: '0 6px 10px #1A1F400A',
  floating: '0 14px 36px #1C2A8C33',
  pill: '0 18px 44px #1C2A8C14',
  tabEdge: '-6px 0 8px -6px #00000040',
} as const

const type = (size: number, line: number, weight: number) =>
  ({
    fontSize: `${size}px`,
    lineHeight: `${line}px`,
    fontWeight: weight,
    letterSpacing: '-0.04em',
  }) as const

export const mobileType = {
  titleSection: type(24, 32, 700),
  titleCard: type(20, 28, 700),
  titleSub: type(18, 24, 700),
  tab: type(18, 24, 500),
  bodyLStrong: type(16, 24, 700),
  bodyL: type(16, 24, 500),
  bodyMStrong: type(14, 20, 700),
  bodyM: type(14, 20, 500),
  captionStrong: type(12, 16, 700),
  caption: type(12, 16, 500),
  numberL: type(28, 40, 500),
  numberM: type(20, 28, 700),
} as const

export const mobileColumn: StyleRule = { display: 'flex', flexDirection: 'column', minWidth: 0 }
export const mobileRow: StyleRule = { display: 'flex', alignItems: 'center', minWidth: 0 }
export const mobileCenter: StyleRule = { display: 'flex', alignItems: 'center', justifyContent: 'center' }
export const mobileHitArea = (inset: string): StyleRule => ({
  position: 'relative',
  '::after': { content: '""', position: 'absolute', inset },
})

export const mobileButtonReset: StyleRule = {
  border: 'none',
  background: 'none',
  padding: 0,
  margin: 0,
  color: 'inherit',
  cursor: 'pointer',
  textAlign: 'left',
  fontFamily: 'inherit',
}

export const mobileFocus: StyleRule = {
  selectors: {
    '&:focus-visible': {
      outline: `2px solid ${colors.primary500}`,
      outlineOffset: '2px',
    },
  },
}

export const mobileGlass: StyleRule = {
  backgroundColor: mobileColors.glass,
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  boxShadow: mobileShadow.raised,
}
