import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { zIndex } from '@/styles/tokens/zIndex'

export const inputCellWrapStyle = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'flex-start',
  minHeight: '48px',
})

export const popoverStyle = style({
  position: 'fixed',
  left: 'var(--suggestion-x, -9999px)',
  top: 'var(--suggestion-y, 0px)',
  zIndex: zIndex.tooltip,
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  width: 'min(386px, calc(100vw - 48px))',
  maxHeight: 'calc(100dvh - 16px)',
  overflowY: 'auto',
  padding: '22px',
  borderRadius: '16px',
  border: `1px solid ${colors.gray75}`,
  backgroundColor: colors.white,
  boxShadow: '0 12px 25px rgba(26, 31, 64, 0.08)',
  selectors: {
    '&::before': {
      content: '""',
      position: 'absolute',
      top: '-6px',
      left: 'var(--suggestion-arrow-x, 20px)',
      width: '12px',
      height: '12px',
      backgroundColor: colors.white,
      borderLeft: `1px solid ${colors.gray75}`,
      borderTop: `1px solid ${colors.gray75}`,
      transform: 'rotate(45deg)',
    },
    '&[data-placement="above"]::before': {
      top: 'auto',
      bottom: '-6px',
      borderLeft: 'none',
      borderTop: 'none',
      borderRight: `1px solid ${colors.gray75}`,
      borderBottom: `1px solid ${colors.gray75}`,
    },
  },
})

export const popoverHeaderStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
})

export const popoverHeaderTitleStyle = style({
  fontSize: fontStyles.headingSm.fontSize,
  fontWeight: fontStyles.display.fontWeight,
  lineHeight: 1.4,
  color: colors.primary500,
  letterSpacing: '-0.01em',
})

export const popoverHeaderHintStyle = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: 1.4,
  color: colors.gray500,
  letterSpacing: '-0.01em',
})

export const optionListStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

export const optionCardStyle = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: '12px',
  width: '100%',
  padding: '16px 20px',
  borderRadius: '12px',
  border: `1px solid ${colors.gray100}`,
  backgroundColor: colors.white,
  cursor: 'pointer',
  textAlign: 'left',
  transition: 'border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease',
  selectors: {
    '&:hover': {
      borderColor: colors.primary200,
      backgroundColor: colors.primary50,
      boxShadow: '0 2px 8px rgba(59, 81, 204, 0.08)',
    },
    '&:focus-visible': {
      outline: `2px solid ${colors.primary400}`,
      outlineOffset: '2px',
    },
  },
})

export const optionBodyStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  width: '100%',
})

export const optionCardTopStyle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px',
  width: '100%',
})

export const optionKindRowStyle = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '6px',
  minWidth: 0,
})

export const optionKindLabelStyle = style({
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.display.fontWeight,
  lineHeight: 1.4,
  color: colors.primary500,
  letterSpacing: '-0.01em',
})

export const optionAiAssistantBadgeStyle = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '3px',
  padding: '2px 8px',
  borderRadius: '999px',
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.display.fontWeight,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.primary700,
  backgroundColor: colors.primary100,
})

export const optionMetaStyle = style({
  flexShrink: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  lineHeight: 1.4,
  color: colors.gray500,
  letterSpacing: '-0.01em',
})

export const optionPreviewStyle = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: 1.4,
  color: colors.gray900,
  letterSpacing: '-0.01em',
  whiteSpace: 'pre-wrap',
  wordBreak: 'break-word',
  display: '-webkit-box',
  WebkitLineClamp: 3,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
})

export const optionSubPreviewStyle = style({
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  lineHeight: 1.4,
  color: colors.gray500,
  letterSpacing: '-0.01em',
  whiteSpace: 'pre-wrap',
  wordBreak: 'break-word',
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
})

export const optionFooterStyle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: '2px',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.display.fontWeight,
  lineHeight: 1.4,
  color: colors.primary500,
  letterSpacing: '-0.01em',
})
