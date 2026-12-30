import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/tokens/colors'
import { zIndex } from '@/styles/tokens/zIndex'
import { media } from '@/styles/tokens/breakpoints'

export const overlayStyle = style({
  position: 'fixed',
  inset: 0,
  width: '100%',
  height: '100dvh',
  maxHeight: '100dvh',
  boxSizing: 'border-box',
  padding: '5dvh 16px',
  backgroundColor: 'rgba(0, 0, 0, 0.2)',
  backdropFilter: 'blur(4px)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'flex-start',
  overflowY: 'auto',
  zIndex: zIndex.modal,
  overscrollBehavior: 'none',
  '@media': {
    [media.phone]: {
      padding: '8dvh 0 0',
    },
  },
})

export const overlayDimStyle = style({
  backgroundColor: 'rgba(54, 55, 68, 0.5)',
  backdropFilter: 'none',
})

export const modalRecipe = recipe({
  base: {
    backgroundColor: colors.white,
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
    minHeight: 0,
    marginTop: 'auto',
    marginBottom: 'auto',
    maxHeight: 'min(90dvh, 100%)',
    overflow: 'hidden',
    overscrollBehavior: 'contain',
    '@media': {
      [media.phone]: {
        marginBottom: 0,
      },
    },
  },
  variants: {
    size: {
      sm: {
        width: '420px',
        maxWidth: 'calc(100vw - 32px)',
        borderRadius: '16px',
        padding: '24px',
        '@media': {
          [media.phone]: {
            width: '100%',
            maxWidth: '100%',
            borderRadius: '20px 20px 0 0',
            padding: '20px 16px calc(16px + env(safe-area-inset-bottom, 0px))',
          },
        },
      },
      promo: {
        width: '400px',
        maxWidth: 'calc(100vw - 32px)',
        borderRadius: '24px',
        padding: 0,
        overflow: 'hidden',
        boxShadow: '0 16px 48px rgba(26, 31, 64, 0.16)',
        '@media': {
          [media.phone]: {
            width: '100%',
            maxWidth: '100%',
            borderRadius: '20px 20px 0 0',
            padding: 0,
            boxShadow: 'none',
          },
        },
      },
      leave: {
        width: '400px',
        maxWidth: 'calc(100vw - 32px)',
        borderRadius: '16px',
        padding: '44px 24px 24px',
        gap: '32px',
        '@media': {
          [media.phone]: {
            width: '100%',
            maxWidth: '100%',
            borderRadius: '20px 20px 0 0',
            padding: '44px 24px calc(24px + env(safe-area-inset-bottom, 0px))',
          },
        },
      },
      confirm: {
        width: '400px',
        maxWidth: 'calc(100vw - 32px)',
        borderRadius: '16px',
        padding: '24px',
        '@media': {
          [media.phone]: {
            width: '100%',
            maxWidth: '100%',
            borderRadius: '20px 20px 0 0',
            padding: '20px 16px calc(16px + env(safe-area-inset-bottom, 0px))',
          },
        },
      },
      md: {
        width: '640px',
        maxWidth: 'calc(100vw - 32px)',
        borderRadius: '24px',
        padding: '48px',
        '@media': {
          [media.phone]: {
            width: '100%',
            maxWidth: '100%',
            padding: '20px 16px calc(16px + env(safe-area-inset-bottom, 0px))',
            borderRadius: '20px 20px 0 0',
          },
        },
      },
      lg: {
        width: '960px',
        maxWidth: 'calc(100vw - 32px)',
        borderRadius: '24px',
        padding: '32px',
        '@media': {
          [media.phone]: {
            width: '100%',
            maxWidth: '100%',
            padding: '20px 16px calc(16px + env(safe-area-inset-bottom, 0px))',
            borderRadius: '20px 20px 0 0',
          },
        },
      },
      form: {
        width: '600px',
        maxWidth: 'calc(100vw - 32px)',
        borderRadius: '24px',
        padding: '36px',
        '@media': {
          [media.phone]: {
            width: '100%',
            maxWidth: '100%',
            padding: '20px 16px calc(16px + env(safe-area-inset-bottom, 0px))',
            borderRadius: '20px 20px 0 0',
          },
        },
      },
      panel: {
        width: '560px',
        maxWidth: 'calc(100vw - 32px)',
        borderRadius: '24px',
        padding: '36px',
        '@media': {
          [media.phone]: {
            width: '100%',
            maxWidth: '100%',
            padding: '20px 16px calc(16px + env(safe-area-inset-bottom, 0px))',
            borderRadius: '20px 20px 0 0',
          },
        },
      },
      day: {
        width: '680px',
        maxWidth: 'calc(100vw - 32px)',
        borderRadius: '20px',
        padding: 0,
        boxShadow: '0 24px 60px rgba(13, 15, 51, 0.18)',
        '@media': {
          [media.phone]: {
            width: '100%',
            maxWidth: '100%',
            padding: 0,
            borderRadius: '20px 20px 0 0',
            boxShadow: 'none',
          },
        },
      },
      prompt: {
        width: '560px',
        maxWidth: 'calc(100vw - 32px)',
        borderRadius: '16px',
        padding: '44px 24px',
        gap: '32px',
        '@media': {
          [media.phone]: {
            width: '100%',
            maxWidth: '100%',
            padding: '20px 16px calc(16px + env(safe-area-inset-bottom, 0px))',
            borderRadius: '20px 20px 0 0',
          },
        },
      },
      narrow: {
        width: '496px',
        maxWidth: 'calc(100vw - 32px)',
        borderRadius: '24px',
        padding: '36px',
        '@media': {
          [media.phone]: {
            width: '100%',
            maxWidth: '100%',
            padding: '20px 16px calc(16px + env(safe-area-inset-bottom, 0px))',
            borderRadius: '20px 20px 0 0',
          },
        },
      },
      schedule: {
        width: '1040px',
        maxWidth: 'calc(100vw - 32px)',
        borderRadius: '24px',
        padding: '36px',
        boxShadow: '0 12px 25px rgba(26, 31, 64, 0.08)',
        '@media': {
          [media.phone]: {
            width: '100%',
            maxWidth: '100%',
            padding: '20px 16px calc(16px + env(safe-area-inset-bottom, 0px))',
            borderRadius: '20px 20px 0 0',
            boxShadow: 'none',
          },
        },
      },
      plans: {
        width: '1200px',
        maxWidth: 'calc(100vw - 32px)',
        borderRadius: '24px',
        padding: '32px',
        boxShadow: '0 24px 60px rgba(10, 14, 40, 0.18)',
        '@media': {
          [media.phone]: {
            width: '100%',
            maxWidth: '100%',
            padding: '20px 16px calc(16px + env(safe-area-inset-bottom, 0px))',
            borderRadius: '20px 20px 0 0',
            boxShadow: 'none',
          },
        },
      },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

/** Scrolls when content exceeds the viewport. Action rows belong in `modalFooterStyle`. */
export const modalBodyStyle = style({
  flex: '1 1 auto',
  minHeight: 0,
  overflowY: 'auto',
  overscrollBehavior: 'contain',
})

export const modalFooterStyle = style({
  flexShrink: 0,
})
