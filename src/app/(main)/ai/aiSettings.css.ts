import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'
import { mobileTopBarHeightVar } from '@/styles/layoutVars.css'

export const pageRoot = style({
  maxWidth: '1200px',
})

export const saveBar = style({
  position: 'sticky',
  top: mobileTopBarHeightVar,
  zIndex: 20,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '16px',
  margin: '0 -48px 24px',
  padding: '0 48px 16px',
  backgroundColor: colors.background,
  '@media': {
    [media.phone]: {
      margin: '0 -16px 16px',
      padding: '0 16px 12px',
    },
  },
})

export const pageTitle = style({
  margin: 0,
  fontSize: fontStyles.display.fontSize,
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray900,
  '@media': {
    [media.phone]: {
      fontSize: fontStyles.headingLg.fontSize,
    },
  },
})

export const sectionDisabled = style({
  opacity: 0.45,
  pointerEvents: 'none',
})

export const intro = style({
  margin: '0 0 20px',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray600,
})

export const cardStack = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
})

export const card = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  backgroundColor: colors.white,
  borderRadius: '16px',
  padding: '28px 32px',
  '@media': {
    [media.phone]: {
      padding: '20px',
    },
  },
})

export const sectionTitle = style({
  margin: 0,
  fontSize: fontStyles.headingLg.fontSize,
  fontWeight: fontStyles.headingLg.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray900,
  '@media': {
    [media.phone]: {
      fontSize: '20px',
    },
  },
})

export const optionGroup = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
})

export const modeHelp = style({
  margin: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray600,
})

export const fieldTitle = style({
  margin: '0 0 10px',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray900,
  whiteSpace: 'nowrap',
  flexShrink: 0,
})

export const fieldTitleInline = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray900,
  whiteSpace: 'nowrap',
  flexShrink: 0,
})

export const fieldRow = style({
  marginBottom: 0,
})

export const chipRow = style({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '8px',
})

export const chip = style({
  border: 'none',
  borderRadius: '6px',
  padding: '6px 12px',
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  flexShrink: 0,
  '@media': {
    [media.phone]: {
      minHeight: '36px',
      padding: '8px 12px',
    },
  },
})

export const chipActive = style({
  backgroundColor: colors.primary100,
  color: colors.primary500,
})

export const chipInactive = style({
  backgroundColor: colors.gray50,
  color: colors.gray600,
})

export const presetHelper = style({
  margin: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray600,
})

export const customWrap = style({
  marginTop: '12px',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

export const customLabelRow = style({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '8px 12px',
})

export const customLabel = style({
  fontSize: '16px',
  fontWeight: 600,
  color: colors.gray700,
  letterSpacing: '-0.03em',
  whiteSpace: 'nowrap',
  flexShrink: 0,
})

export const customHint = style({
  fontSize: '14px',
  fontWeight: 500,
  color: colors.gray500,
  letterSpacing: '-0.03em',
  flex: '1 1 auto',
  minWidth: 0,
})

export const textarea = style({
  width: '100%',
  minHeight: '80px',
  borderRadius: '12px',
  border: `1px solid ${colors.gray100}`,
  padding: '12px 14px',
  fontSize: '14px',
  fontWeight: 500,
  color: colors.gray900,
  lineHeight: '140%',
  boxSizing: 'border-box',
  resize: 'vertical',
  selectors: {
    '&:focus': {
      outline: `2px solid ${colors.primary200}`,
      outlineOffset: '1px',
    },
  },
})

export const analyzeRow = style({
  display: 'flex',
  justifyContent: 'flex-end',
})

export const sampleBox = style({
  marginTop: 0,
  backgroundColor: colors.gray50,
  borderRadius: '12px',
  padding: '16px',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray700,
  whiteSpace: 'pre-wrap',
})

export const includeTitleRow = style({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '8px',
  marginBottom: 0,
})

export const includeHint = style({
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  color: colors.gray500,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  flex: '1 1 auto',
  minWidth: 0,
})

export const emojiBlock = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
})

export const emojiLabelRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
})

export const toggle = style({
  width: '36px',
  height: '20px',
  borderRadius: '99px',
  border: 'none',
  position: 'relative',
  cursor: 'pointer',
  padding: 0,
  flexShrink: 0,
})

export const toggleOn = style({
  backgroundColor: colors.primary500,
})

export const toggleOff = style({
  backgroundColor: colors.gray200,
})

export const toggleKnob = style({
  width: '16px',
  height: '16px',
  borderRadius: '50%',
  backgroundColor: colors.white,
  position: 'absolute',
  top: '2px',
  transition: 'left 0.15s ease',
})

export const toggleKnobOn = style({
  left: '18px',
})

export const toggleKnobOff = style({
  left: '2px',
})

export const toggleHelp = style({
  margin: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray600,
})

export const saveButton = style({
  selectors: {
    '&&': {
      height: '36px',
      borderRadius: '6px',
      padding: '8px 12px',
      color: colors.white,
    },
  },
})

export const saveRow = style({
  display: 'flex',
  justifyContent: 'flex-end',
  flexShrink: 0,
})

