import { globalStyle, style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { mobileColors, mobileColumn as column, mobileRow as row, mobileShadow, mobileType } from '@/styles/tokens/mobile'

export const preview = style({
  ...column,
  position: 'relative',
  isolation: 'isolate',
  gap: '16px',
  padding: '16px',
  borderRadius: '12px',
  background: `linear-gradient(to bottom, ${colors.gray50}00, ${colors.gray50})`,
})
export const glowClip = style({
  position: 'absolute',
  zIndex: -1,
  inset: '-120px 0 0',
  overflow: 'hidden',
  pointerEvents: 'none',
})
export const glow = style({
  position: 'absolute',
  top: 0,
  left: '50%',
  width: '620px',
  height: '620px',
  maxWidth: 'none',
  transform: 'translateX(-50%)',
})
export const hello = style({ ...column, alignItems: 'center', gap: '8px', padding: '16px 0', textAlign: 'center' })
export const helloClass = style({ ...mobileType.bodyM, margin: 0, color: colors.primary500 })
export const helloTitle = style({
  ...mobileType.numberL,
  fontWeight: 700,
  margin: 0,
  color: mobileColors.title,
  '@media': { 'screen and (max-width: 359px)': { fontSize: '24px', lineHeight: '32px' } },
})
export const card = style({
  ...column,
  gap: '12px',
  padding: '20px',
  borderRadius: '12px',
  backgroundColor: colors.white,
  boxShadow: mobileShadow.card,
})
export const cardTitle = style({ ...row, ...mobileType.bodyLStrong, gap: '8px', margin: 0, color: colors.primary500 })
export const list = style({ ...column, gap: '12px', margin: 0, padding: 0, listStyle: 'none' })
export const todo = style({
  ...row,
  ...mobileType.bodyL,
  gap: '8px',
  padding: '4px',
  color: mobileColors.title,
  selectors: { '& + &': { paddingTop: '16px', borderTop: `1px solid ${mobileColors.divider}` } },
})
export const timeline = style({ ...column, margin: 0, padding: 0, listStyle: 'none' })
export const stop = style({
  ...column,
  position: 'relative',
  gap: '8px',
  padding: '0 0 20px 20px',
  '::before': {
    content: '""',
    position: 'absolute',
    top: '8px',
    left: 0,
    width: '8px',
    height: '8px',
    borderRadius: '999px',
    backgroundColor: colors.primary500,
  },
  '::after': {
    content: '""',
    position: 'absolute',
    top: '16px',
    bottom: 0,
    left: '3.5px',
    width: '1px',
    background: `repeating-linear-gradient(to bottom, ${colors.gray300} 0 2px, transparent 2px 4px)`,
  },
  selectors: {
    '&:last-child': { paddingBottom: 0 },
    '&:last-child::after': { display: 'none' },
  },
})
export const stopDate = style({ ...mobileType.bodyLStrong, color: colors.primary500 })
export const stopRow = style({ ...row, ...mobileType.bodyL, flexWrap: 'wrap', gap: '0 8px', color: mobileColors.title })
export const present = style({ color: colors.success500, selectors: { '&[data-absent="true"]': { color: colors.error500 } } })
export const stopNote = style({ color: mobileColors.sub })
export const rate = style({ ...row, ...mobileType.numberL, alignItems: 'flex-end', gap: '4px', margin: 0, color: mobileColors.title })
globalStyle(`${rate} > span`, { ...mobileType.bodyL, color: mobileColors.sub })
