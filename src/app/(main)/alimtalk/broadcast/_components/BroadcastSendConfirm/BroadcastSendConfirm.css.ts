import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { zIndex } from '@/styles/tokens/zIndex'

const tracking = '-0.01em'
const line = '#EDEDF2'

export const overlay = style({
  position: 'fixed',
  inset: 0,
  width: '100%',
  height: '100dvh',
  maxHeight: '100dvh',
  boxSizing: 'border-box',
  padding: '16px',
  paddingTop: 'max(16px, env(safe-area-inset-top, 0px))',
  paddingBottom: 'max(16px, env(safe-area-inset-bottom, 0px))',
  backgroundColor: `color-mix(in srgb, ${colors.gray900} 40%, transparent)`,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'flex-start',
  overflowY: 'auto',
  zIndex: zIndex.modal,
  overscrollBehavior: 'none',
})

export const dialog = style({
  width: '400px',
  maxWidth: '100%',
  marginTop: 'auto',
  marginBottom: 'auto',
  boxSizing: 'border-box',
  backgroundColor: colors.white,
  borderRadius: '16px',
  boxShadow: '0 12px 25px rgba(26, 31, 64, 0.08)',
  display: 'flex',
  flexDirection: 'column',
  flexShrink: 0,
  minHeight: 0,
  maxHeight: '100%',
  overflow: 'hidden',
})

export const scroll = style({
  flex: '1 1 auto',
  minHeight: 0,
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
})

export const summary = style({
  padding: '44px 24px',
  gap: '32px',
})

export const roster = style({
  padding: '36px 24px',
  gap: '24px',
})

export const summaryStack = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  width: '100%',
})

export const title = style({
  margin: 0,
  fontSize: fontStyles.headingMd.fontSize,
  fontWeight: fontStyles.headingMd.fontWeight,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray900,
  textAlign: 'center',
})

export const titleStart = style({
  textAlign: 'left',
  flex: '1 1 auto',
  minWidth: 0,
})

export const lead = style({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
})

export const subtitle = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray500,
  textAlign: 'center',
})

export const caution = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.error500,
  textAlign: 'center',
})

export const summaryBox = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  width: '100%',
  boxSizing: 'border-box',
  padding: '12px 14px',
  borderRadius: '12px',
  backgroundColor: colors.background,
})

export const summaryRow = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '12px',
  width: '100%',
})

export const summaryLabel = style({
  width: '72px',
  flexShrink: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray500,
})

export const summaryValue = style({
  flex: '1 1 auto',
  minWidth: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray900,
})

export const rosterLinkWrap = style({
  paddingLeft: '84px',
})

export const rosterLink = style({
  height: '29px',
  padding: '6px 0',
  border: 'none',
  background: 'none',
  cursor: 'pointer',
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: '700',
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.primary500,
})

export const actions = style({
  display: 'flex',
  gap: '8px',
  width: '100%',
  flexShrink: 0,
})

export const actionSlot = style({
  flex: '1 1 0',
  minWidth: 0,
})

export const sendButton = style({
  selectors: {
    '&&': { color: colors.white },
  },
})

export const header = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  width: '100%',
})

export const backButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '24px',
  height: '24px',
  padding: 0,
  border: 'none',
  background: 'none',
  color: colors.gray900,
  cursor: 'pointer',
  flexShrink: 0,
  borderRadius: '8px',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
})

export const tabs = style({
  display: 'flex',
  gap: '8px',
  width: '100%',
})

export const tabRecipe = recipe({
  base: {
    flex: '1 1 0',
    minWidth: 0,
    height: '46px',
    boxSizing: 'border-box',
    borderRadius: '8px',
    padding: '10px 16px',
    cursor: 'pointer',
    fontSize: fontStyles.titleSm.fontSize,
    fontWeight: fontStyles.titleSm.fontWeight,
    lineHeight: 1.4,
    letterSpacing: tracking,
    backgroundColor: colors.white,
    transition: 'background-color 180ms ease, border-color 180ms ease, color 180ms ease',
  },
  variants: {
    selected: {
      true: {
        backgroundColor: colors.primary50,
        border: `1.5px solid ${colors.primary500}`,
        color: colors.primary500,
      },
      false: {
        border: `1px solid ${colors.gray100}`,
        color: colors.gray700,
      },
    },
  },
})

export const search = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  width: '100%',
  boxSizing: 'border-box',
  padding: '12px 14px',
  borderRadius: '8px',
  border: `1px solid ${colors.gray80}`,
  backgroundColor: colors.white,
})

export const searchInput = style({
  flex: '1 1 auto',
  minWidth: 0,
  border: 'none',
  outline: 'none',
  padding: 0,
  margin: 0,
  background: 'transparent',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray900,
  '::placeholder': {
    color: colors.gray500,
  },
})

export const list = style({
  flex: '1 1 auto',
  minHeight: 0,
  maxHeight: '228px',
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
})

export const row = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '10px 4px',
  borderBottom: `1px solid ${line}`,
  boxSizing: 'border-box',
})

export const nameGroup = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  flex: '1 1 auto',
  minWidth: 0,
})

export const name = style({
  flexShrink: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: '700',
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray900,
})

export const className = style({
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray500,
})

export const phone = style({
  flexShrink: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray700,
})

export const empty = style({
  margin: 0,
  padding: '24px 4px',
  textAlign: 'center',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: 1.4,
  letterSpacing: tracking,
  color: colors.gray500,
})
