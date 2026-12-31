import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'
import { zIndex } from '@/styles/tokens/zIndex'
import { mobileColors, mobileFocus, mobileGlass } from '@/styles/tokens/mobile'

export const navStyle = style({
  display: 'none',
  '@media': {
    [media.phone]: {
      display: 'flex',
      position: 'fixed',
      left: 0,
      right: 0,
      bottom: 'calc(16px + env(safe-area-inset-bottom, 0px))',
      padding: '0 16px',
      zIndex: zIndex.bottomNav,
      pointerEvents: 'none',
    },
  },
})

export const pillStyle = style({
  ...mobileGlass,
  flex: 1,
  minWidth: 0,
  height: '64px',
  padding: '0 6px',
  borderRadius: '32px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  pointerEvents: 'auto',
})

export const itemStyle = style([
  mobileFocus,
  {
    flex: '1 0 0',
    minWidth: 0,
    height: '52px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '4px',
    borderRadius: '28px',
    color: mobileColors.title,
    textDecoration: 'none',
    textAlign: 'center',
    whiteSpace: 'nowrap',
    fontSize: '10px',
    lineHeight: '14px',
    fontWeight: 500,
    letterSpacing: '-0.04em',
  },
])

export const itemActiveStyle = style({
  color: colors.primary500,
  backgroundColor: colors.primary50,
})

export const iconStyle = style({
  width: '24px',
  height: '24px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})
