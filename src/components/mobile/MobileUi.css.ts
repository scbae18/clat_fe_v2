import { globalStyle, keyframes, style, styleVariants } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors, buttonStateOverlay } from '@/styles/tokens/colors'
import { zIndex } from '@/styles/tokens/zIndex'
import { media } from '@/styles/tokens/breakpoints'
import {
  mobileButtonReset,
  mobileColors,
  mobileFocus,
  mobileShadow,
  mobileType,
} from '@/styles/tokens/mobile'

const fadeIn = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } })
const slideUp = keyframes({ from: { transform: 'translateY(100%)' }, to: { transform: 'translateY(0)' } })

export const icon = style({
  display: 'block',
  flexShrink: 0,
  maxWidth: 'none',
})

export const overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: zIndex.modal,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  backgroundColor: mobileColors.dim,
  animation: `${fadeIn} 0.2s ease`,
  wordBreak: 'keep-all',
  overflowWrap: 'break-word',
  '@media': {
    [media.desktop]: { display: 'none' },
  },
})

export const sheet = style({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  maxHeight: 'calc(100dvh - 48px - env(safe-area-inset-top, 0px))',
  padding: '12px 20px calc(28px + env(safe-area-inset-bottom, 0px))',
  borderRadius: '24px 24px 0 0',
  backgroundColor: mobileColors.surface,
  overflow: 'hidden',
  outline: 'none',
  animation: `${slideUp} 0.26s cubic-bezier(0.2, 0.8, 0.2, 1)`,
})

export const sheetGap = styleVariants({
  md: { gap: '16px' },
  lg: { gap: '20px' },
})

export const handleArea = style({
  display: 'flex',
  justifyContent: 'center',
  flexShrink: 0,
  padding: '12px 0',
  margin: '-12px 0',
  touchAction: 'none',
})

export const handle = style({
  width: '40px',
  height: '4px',
  borderRadius: '999px',
  backgroundColor: colors.gray300,
})

export const sheetHead = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  flexShrink: 0,
})

export const sheetTitle = style({
  ...mobileType.titleCard,
  flex: 1,
  minWidth: 0,
  margin: 0,
  color: mobileColors.title,
})

export const sheetClose = style([
  mobileButtonReset,
  mobileFocus,
  {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '36px',
    height: '20px',
    flexShrink: 0,
    borderRadius: '8px',
    '::after': { content: '""', position: 'absolute', inset: '-10px -4px' },
  },
])

export const sheetBody = style({
  display: 'flex',
  flexDirection: 'column',
  flex: '1 1 auto',
  minHeight: 0,
  margin: '0 -20px',
  padding: '0 20px',
  overflowY: 'auto',
  overscrollBehavior: 'contain',
})

export const sheetFooter = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  flexShrink: 0,
})

export const actions = style({
  display: 'flex',
  gap: '8px',
  width: '100%',
})

export const button = recipe({
  base: [
    mobileButtonReset,
    mobileFocus,
    {
      ...mobileType.bodyLStrong,
      flex: '1 1 0',
      minWidth: 0,
      height: '48px',
      padding: '0 20px',
      borderRadius: '8px',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      whiteSpace: 'nowrap',
      selectors: {
        '&:disabled': {
          backgroundColor: colors.disabledBg,
          color: colors.gray300,
          cursor: 'not-allowed',
        },
      },
    },
  ],
  variants: {
    tone: {
      primary: {
        backgroundColor: colors.primary500,
        color: colors.white,
        selectors: { '&:active:not(:disabled)': { backgroundImage: buttonStateOverlay.black18 } },
      },
      gray: {
        backgroundColor: colors.gray50,
        color: mobileColors.body,
        selectors: { '&:active:not(:disabled)': { backgroundImage: buttonStateOverlay.gray12 } },
      },
      danger: {
        backgroundColor: colors.error500,
        color: colors.white,
        selectors: { '&:active:not(:disabled)': { backgroundImage: buttonStateOverlay.black18 } },
      },
    },
  },
  defaultVariants: { tone: 'primary' },
})

export const dialogOverlay = style([
  overlay,
  {
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },
])

export const dialog = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  width: '100%',
  maxWidth: '350px',
  padding: '24px 20px 20px',
  borderRadius: '24px',
  backgroundColor: mobileColors.surface,
  boxShadow: mobileShadow.raised,
  outline: 'none',
})

export const dialogCopy = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

export const dialogTitle = style({
  ...mobileType.titleCard,
  margin: 0,
  color: mobileColors.title,
})

export const dialogText = style({
  ...mobileType.bodyM,
  margin: 0,
  color: mobileColors.sub,
})

export const avatar = style([
  mobileButtonReset,
  mobileFocus,
  {
    ...mobileType.bodyMStrong,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    flexShrink: 0,
    borderRadius: '999px',
    backgroundColor: colors.background,
    color: colors.primary500,
    textAlign: 'center',
    selectors: {
      '&[data-tone="brand"]': { backgroundColor: colors.primary50 },
    },
  },
])

export const sheetPage = style({
  padding: '12px 24px calc(34px + env(safe-area-inset-bottom, 0px))',
  backgroundColor: mobileColors.page,
})
globalStyle(`${sheetPage} ${handleArea}`, { marginBottom: '-2px' })
globalStyle(`${sheetPage} ${handle}`, { backgroundColor: colors.gray100 })
globalStyle(`${sheetPage} ${sheetHead}`, { padding: '0 4px', alignItems: 'flex-start' })
globalStyle(`${sheetPage} ${sheetTitle}`, { fontWeight: 600 })
globalStyle(`${sheetPage} ${sheetClose}`, { width: '24px', height: '24px' })
globalStyle(`${sheetPage} ${sheetBody}`, { margin: '0 -24px', padding: '0 24px' })

export const sheetHeadTop = style({ alignItems: 'flex-start' })
export const sheetCopy = style({ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1, minWidth: 0 })
export const sheetCopyWide = style({ gap: '8px' })
export const sheetTitleRow = style({ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '4px 8px' })
export const sheetTitleAuto = style({ flex: '0 1 auto' })
export const sheetSub = style({ ...mobileType.bodyM, margin: 0, color: mobileColors.sub })

export const dialogCentered = style({
  gap: '16px',
  padding: '24px',
  maxHeight: 'calc(100dvh - 40px)',
  overflowY: 'auto',
})
globalStyle(`${dialogCentered} ${dialogCopy}`, { gap: '16px', padding: '12px 0', textAlign: 'center' })
globalStyle(`${dialogCentered} ${dialogText}`, { whiteSpace: 'pre-line' })
globalStyle(`${dialogCentered} ${actions} > button`, { padding: '0 8px' })