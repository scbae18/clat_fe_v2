import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'

export const sectionHeaderStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  marginBottom: '12px',
})

export const compactHeaderStyle = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '4px',
  marginBottom: '12px',
})

export const categoryMarkStyle = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  flexShrink: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  color: colors.gray500,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
})

export const categoryDividerStyle = style({
  color: colors.gray200,
})

export const rowListStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

export const rowStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  backgroundColor: colors.white,
  borderRadius: '8px',
  minHeight: '52px',
  padding: '12px',
  userSelect: 'none',
  flexWrap: 'wrap',
})

export const rowDraggingStyle = style({
  opacity: 0.5,
  boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
})

export const compactRowStyle = style({
  flexWrap: 'nowrap',
  minHeight: '44px',
  padding: '8px 12px',
  '@media': {
    [media.phone]: {
      flexWrap: 'wrap',
    },
  },
})

export const dragHandleStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '3px',
  cursor: 'grab',
  flexShrink: 0,
  color: colors.gray200,
  '@media': {
    [media.phone]: {
      minWidth: '44px',
      minHeight: '44px',
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
  selectors: {
    '&:active': {
      cursor: 'grabbing',
    },
  },
})

export const dragDotRowStyle = style({
  display: 'flex',
  gap: '3px',
})

export const dragDotStyle = style({
  width: '3px',
  height: '3px',
  borderRadius: '50%',
  backgroundColor: 'currentColor',
})

export const rowLabelStyle = style({
  flex: 1,
  minWidth: 0,
  fontSize: fontStyles.titleMd.fontSize,
  fontWeight: fontStyles.titleMd.fontWeight,
  color: colors.gray700,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

export const itemTypeBadgeStyle = style({
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  color: colors.gray500,
  letterSpacing: '-0.03em',
  flexShrink: 0,
})

export const recipientGroupStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  flexShrink: 0,
})

export const recipientButtonStyle = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '6px 10px',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.titleSm.fontWeight,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  whiteSpace: 'nowrap',
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
  backgroundColor: colors.gray50,
  color: colors.gray500,
  transition: 'background-color 0.2s, color 0.2s',
  selectors: {
    '&:hover:not(:disabled)': {
      backgroundColor: colors.gray100,
    },
    '&[data-pressed="true"]': {
      backgroundColor: colors.primary100,
      color: colors.primary500,
    },
    '&[data-pressed="true"]:hover:not(:disabled)': {
      backgroundColor: colors.primary200,
    },
    '&:disabled': {
      cursor: 'not-allowed',
      backgroundColor: colors.gray50,
      color: colors.gray200,
    },
    '&[data-pressed="true"]:disabled': {
      backgroundColor: colors.primary50,
      color: colors.primary300,
    },
    '&[data-static="true"]': {
      cursor: 'default',
    },
  },
})

/** 템플릿 문자 설정의 학부모·학생. 높이 24, 모서리 4, 켜지면 파란 테두리. */
export const compactRecipientStyle = style({
  selectors: {
    '&&': {
      height: '24px',
      padding: '0 8px',
      borderRadius: '4px',
      border: `1px solid ${colors.gray200}`,
      backgroundColor: colors.white,
      color: colors.gray500,
      fontSize: fontStyles.labelSm.fontSize,
      fontWeight: fontStyles.labelSm.fontWeight,
    },
    '&&:hover:not(:disabled)': {
      backgroundColor: colors.gray50,
    },
    '&&[data-pressed="true"]': {
      backgroundColor: colors.primary50,
      borderColor: colors.primary300,
      color: colors.primary500,
    },
    '&&[data-pressed="true"]:hover:not(:disabled)': {
      backgroundColor: colors.primary50,
    },
    '&&:disabled': {
      borderColor: colors.gray100,
      backgroundColor: colors.gray50,
      color: colors.gray200,
    },
    '&&[data-pressed="true"]:disabled': {
      backgroundColor: colors.primary50,
      borderColor: colors.primary100,
      color: colors.primary300,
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

export const dialogListStyle = style({
  selectors: {
    '&&': {
      gap: '12px',
    },
  },
})

const dialogCategoryBase = {
  flexShrink: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  whiteSpace: 'nowrap',
} as const

export const dialogCategoryCommonStyle = style({
  ...dialogCategoryBase,
  color: colors.primary500,
})

export const dialogCategoryIndividualStyle = style({
  ...dialogCategoryBase,
  color: colors.gray600,
})

export const dialogRowStyle = style({
  selectors: {
    '&&': {
      backgroundColor: colors.gray50,
      borderRadius: '10px',
      minHeight: '44px',
      padding: '10px 12px',
    },
  },
})

export const dialogDraggingStyle = style({
  selectors: {
    '&&': {
      opacity: 1,
      boxShadow: '0 4px 12px rgba(59, 82, 204, 0.18)',
      outline: `1.5px solid ${colors.primary400}`,
      outlineOffset: '-1.5px',
    },
  },
})

export const dialogLabelStyle = style({
  selectors: {
    '&&': {
      fontSize: fontStyles.bodyMd.fontSize,
      fontWeight: fontStyles.bodyMd.fontWeight,
      color: colors.gray900,
    },
  },
})

export const dialogLabelMutedStyle = style({
  selectors: {
    '&&': {
      fontSize: fontStyles.bodyMd.fontSize,
      fontWeight: fontStyles.bodyMd.fontWeight,
      color: colors.gray500,
    },
  },
})

export const dialogRecipientStyle = style({
  selectors: {
    '&&': {
      height: '24px',
      padding: '0 8px',
      borderRadius: '4px',
      border: `1px solid ${colors.gray100}`,
      backgroundColor: colors.background,
      color: colors.gray700,
      fontSize: fontStyles.labelSm.fontSize,
      fontWeight: fontStyles.labelSm.fontWeight,
    },
    '&&:hover:not(:disabled)': {
      backgroundColor: colors.gray50,
    },
    '&&[data-pressed="true"]': {
      backgroundColor: colors.primary50,
      border: `1.5px solid ${colors.primary500}`,
      color: colors.primary500,
    },
    '&&[data-pressed="true"]:hover:not(:disabled)': {
      backgroundColor: colors.primary50,
    },
    '&&:disabled': {
      backgroundColor: colors.background,
      borderColor: colors.gray100,
      color: colors.gray300,
    },
    '&&[data-pressed="true"]:disabled': {
      backgroundColor: colors.primary50,
      border: `1.5px solid ${colors.primary300}`,
      color: colors.primary300,
    },
    '&&[data-static="true"]:hover': {
      backgroundColor: colors.background,
    },
    '&&[data-pressed="true"][data-static="true"]:hover': {
      backgroundColor: colors.primary50,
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
