import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'

export const headerStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  marginBottom: '24px',
})

export const classListStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  marginBottom: '24px',
  maxHeight: '320px',
  overflowY: 'auto',
})

export const classItemStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  width: '100%',
  padding: '12px',
  border: '1.5px solid transparent',
  borderRadius: '10px',
  backgroundColor: 'transparent',
  textAlign: 'left',
  cursor: 'pointer',
  boxSizing: 'border-box',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
})

export const classItemSelectedStyle = style({
  backgroundColor: colors.primary50,
  borderColor: colors.primary400,
  selectors: {
    '&:hover': {
      backgroundColor: colors.primary50,
    },
  },
})

export const radioStyle = style({
  flexShrink: 0,
  width: '18px',
  height: '18px',
  borderRadius: '50%',
  boxSizing: 'border-box',
  border: `1.5px solid ${colors.gray200}`,
  backgroundColor: colors.white,
})

export const radioSelectedStyle = style({
  border: `5px solid ${colors.primary500}`,
})

export const classNameStyle = style({
  fontSize: fontStyles.bodyLg.fontSize,
  fontWeight: fontStyles.bodyLg.fontWeight,
  color: colors.gray900,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
  whiteSpace: 'nowrap',
})

export const classMetaStyle = style({
  display: 'flex',
  gap: '4px',
  minWidth: 0,
})

export const metaChipStyle = style({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '3px 8px',
  borderRadius: '6px',
  backgroundColor: colors.gray50,
  color: colors.gray700,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
  whiteSpace: 'nowrap',
})

export const actionsStyle = style({
  display: 'flex',
  gap: '8px',
})

export const emptyStyle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '48px 0',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  color: colors.gray300,
  letterSpacing: '-0.03em',
})
