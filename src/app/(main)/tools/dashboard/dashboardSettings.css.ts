import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'

export const layout = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 540px) minmax(0, 540px)',
  gap: '24px',
  alignItems: 'start',
  justifyContent: 'start',
  '@media': {
    [media.phone]: {
      gridTemplateColumns: '1fr',
    },
  },
})

export const editorCol = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
  alignItems: 'stretch',
  width: '540px',
  maxWidth: '100%',
  minWidth: 0,
})

export const icon20 = style({
  display: 'block',
  width: '20px',
  height: '20px',
})

export const editor = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '36px',
  padding: '32px',
  borderRadius: '16px',
  backgroundColor: colors.gray50,
})

export const section = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
})

export const list = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

export const sectionTitle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  margin: 0,
})

export const sectionName = style({
  fontSize: '20px',
  fontWeight: 600,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const sectionHint = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const fixedRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '14px 16px',
  borderRadius: '12px',
  border: `1px solid ${colors.gray50}`,
  backgroundColor: colors.white,
})

export const row = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '14px 16px 14px 10px',
  borderRadius: '12px',
  border: `1px solid ${colors.gray50}`,
  backgroundColor: colors.white,
})

export const rowDragging = style({
  boxShadow: '0 8px 20px rgba(31, 41, 89, 0.1)',
})

export const grip = style({
  display: 'inline-flex',
  width: '20px',
  height: '20px',
  padding: 0,
  border: 'none',
  background: 'transparent',
  cursor: 'grab',
  flexShrink: 0,
})

export const rowIcon = style({
  display: 'inline-flex',
  width: '20px',
  height: '20px',
  flexShrink: 0,
})

export const rowText = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  minWidth: 0,
  flex: 1,
})

export const rowName = style({
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const rowDesc = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const badge = style({
  flexShrink: 0,
  padding: '2px 8px',
  borderRadius: '4px',
  backgroundColor: colors.primary100,
  color: colors.primary500,
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
})

export const actions = style({
  display: 'flex',
  gap: '8px',
})

export const resetButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '36px',
  padding: '8px 12px',
  borderRadius: '6px',
  border: `1.5px solid ${colors.primary500}`,
  backgroundColor: colors.white,
  color: colors.primary500,
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  cursor: 'pointer',
  fontFamily: 'inherit',
  selectors: {
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: 0.5,
    },
  },
})

export const note = style({
  display: 'flex',
  flexDirection: 'column',
  padding: '14px 16px',
  borderRadius: '12px',
  backgroundColor: colors.primary50,
})

export const noteText = style({
  margin: 0,
  color: colors.gray700,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
})

export const noteLink = style({
  color: colors.primary500,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  textDecoration: 'none',
})

export const previewCard = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '16px',
  width: '540px',
  maxWidth: '100%',
  height: '759px',
  padding: '28px',
  borderRadius: '16px',
  border: `1px solid ${colors.gray100}`,
  backgroundColor: colors.white,
  minWidth: 0,
  overflow: 'hidden',
  position: 'relative',
  boxSizing: 'border-box',
  '@media': {
    [media.phone]: {
      height: 'auto',
      overflow: 'visible',
    },
  },
})

export const previewFade = style({
  position: 'absolute',
  left: 0,
  right: 0,
  bottom: 0,
  height: '81px',
  background: `linear-gradient(to bottom, transparent, ${colors.white})`,
  pointerEvents: 'none',
  '@media': {
    [media.phone]: {
      display: 'none',
    },
  },
})

export const previewHead = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  width: '100%',
})

export const previewTitle = style({
  margin: 0,
  fontSize: '20px',
  fontWeight: 600,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const previewHint = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray700,
})

export const previewPhone = style({
  width: '390px',
  maxWidth: '100%',
  maxHeight: '636px',
  overflow: 'auto',
  borderRadius: '20px',
  border: `1px solid ${colors.primary100}`,
  backgroundColor: colors.background,
  boxShadow: '0 8px 24px rgba(31, 41, 89, 0.1)',
})

export const previewTabs = style({
  display: 'flex',
  gap: '8px',
  padding: '56px 24px 8px',
})

export const previewTab = style({
  flex: 1,
  height: '42px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '999px',
  border: `1px solid ${colors.disabledBg}`,
  backgroundColor: colors.white,
  color: colors.gray700,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
})

export const previewTabOn = style({
  borderColor: colors.primary500,
  backgroundColor: colors.primary50,
  color: colors.primary500,
  fontWeight: 700,
})
