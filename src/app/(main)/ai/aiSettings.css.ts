import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'

export const pageRoot = style({
  maxWidth: '1200px',
  '@media': {
    [media.phone]: {
      wordBreak: 'keep-all',
      overflowWrap: 'break-word',
    },
  },
})

export const sectionDisabled = style({
  opacity: 0.4,
  pointerEvents: 'none',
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
  lineHeight: '130%',
  letterSpacing: '-0.01em',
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
  letterSpacing: '-0.01em',
  color: colors.gray600,
})

export const infoBox = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  width: '100%',
  padding: '12px 16px',
  borderRadius: '10px',
  backgroundColor: colors.primary50,
  color: colors.primary500,
})

export const infoIcon = style({
  width: '16px',
  height: '16px',
  flexShrink: 0,
})

export const infoText = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.primary500,
})

export const fieldTitleInline = style({
  margin: 0,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 700,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray900,
  whiteSpace: 'nowrap',
  flexShrink: 0,
})

export const chipRow = style({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '8px',
})

export const chip = style({
  boxSizing: 'border-box',
  height: '36px',
  borderRadius: '6px',
  border: `1px solid ${colors.gray100}`,
  backgroundColor: colors.white,
  padding: '8px 12px',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray700,
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  flexShrink: 0,
  '@media': {
    [media.phone]: {
      minHeight: '44px',
      padding: '8px 12px',
    },
  },
})

export const chipActive = style({
  backgroundColor: colors.primary100,
  border: `1.5px solid ${colors.primary500}`,
  color: colors.primary500,
})

export const chipInactive = style({
  backgroundColor: colors.white,
  border: `1px solid ${colors.gray100}`,
  color: colors.gray700,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
})

export const presetHelper = style({
  margin: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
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
  fontSize: '14px',
  fontWeight: 700,
  color: colors.gray900,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
  whiteSpace: 'nowrap',
  flexShrink: 0,
})

export const customHint = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '140%',
  color: colors.gray500,
  letterSpacing: '-0.01em',
  flex: '1 1 auto',
  minWidth: 0,
})

export const field = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

export const countField = style({
  position: 'relative',
})

export const textarea = style({
  width: '100%',
  borderRadius: '8px',
  border: `1px solid ${colors.gray100}`,
  backgroundColor: colors.white,
  padding: '12px 14px 28px',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '14px',
  fontWeight: 500,
  color: colors.gray900,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  boxSizing: 'border-box',
  resize: 'none',
  selectors: {
    '&::placeholder': {
      color: colors.gray300,
    },
    '&:focus': {
      outline: `2px solid ${colors.primary200}`,
      outlineOffset: '1px',
    },
  },
  '@media': {
    [media.phone]: {
      fontSize: '16px',
      scrollMarginTop: '16px',
      scrollMarginBottom: '35vh',
    },
  },
})

export const textareaDescription = style({
  height: '96px',
})

export const textareaMessages = style({
  height: '112px',
})

export const charCount = style({
  position: 'absolute',
  right: '14px',
  bottom: '10px',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray500,
  pointerEvents: 'none',
})

export const sampleBox = style({
  marginTop: 0,
  backgroundColor: colors.gray50,
  borderRadius: '12px',
  padding: '16px',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray700,
  whiteSpace: 'pre-wrap',
})

export const samplePlaceholder = style({
  color: colors.gray500,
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
  letterSpacing: '-0.01em',
  lineHeight: '140%',
  flex: '1 1 auto',
  minWidth: 0,
})

export const includeWarning = style({
  margin: 0,
  alignSelf: 'flex-start',
  padding: '8px 12px',
  borderRadius: '8px',
  backgroundColor: colors.warning50,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray700,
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
  '@media': {
    [media.phone]: {
      selectors: {
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: '-12px -4px',
        },
      },
    },
  },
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
  letterSpacing: '-0.01em',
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
    '&&:disabled': {
      color: colors.gray300,
    },
  },
  '@media': {
    [media.phone]: {
      selectors: {
        '&&': {
          height: '44px',
          minHeight: '44px',
        },
      },
    },
  },
})

