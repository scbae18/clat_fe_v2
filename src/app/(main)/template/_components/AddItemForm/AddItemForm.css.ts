import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'

export const formStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  padding: '10px',
  backgroundColor: colors.white,
  border: `1px solid ${colors.gray100}`,
  borderRadius: '10px',
})

export const panelInputStyle = style({
  selectors: {
    '&&': {
      height: '44px',
      padding: '12px 16px',
      color: colors.gray900,
      fontWeight: 500,
      letterSpacing: '-0.01em',
    },
  },
  '@media': {
    [media.phone]: {
      selectors: {
        '&&': {
          fontSize: '16px',
          scrollMarginTop: '16px',
          scrollMarginBottom: '35vh',
        },
      },
    },
  },
})

export const panelFieldsStyle = style({
  display: 'contents',
})

export const modalShellStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  minHeight: 0,
  maxHeight: '100%',
})

export const modalFormStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  flex: '1 1 auto',
  minHeight: 0,
  overflowY: 'auto',
  overscrollBehavior: 'contain',
})

export const fieldStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

export const modalFieldStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
})

export const requiredMarkStyle = style({
  color: colors.error500,
})

export const typeGridStyle = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '8px',
})

export const typeCardRecipe = recipe({
  base: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '4px',
    backgroundColor: colors.background,
    border: `1px solid ${colors.gray80}`,
    borderRadius: '8px',
    padding: '12px 14px',
    cursor: 'pointer',
    textAlign: 'left',
    width: '100%',
    selectors: {
      '&:hover': {
        borderColor: colors.primary500,
      },
    },
  },
  variants: {
    selected: {
      true: {
        backgroundColor: colors.primary50,
        border: `1.5px solid ${colors.primary500}`,
      },
      false: {
        selectors: {
          '&:hover': {
            backgroundColor: colors.gray50,
          },
        },
      },
    },
  },
  defaultVariants: {
    selected: false,
  },
})

export const typeIconRecipe = recipe({
  base: {
    display: 'inline-flex',
    flexShrink: 0,
    width: '18px',
    height: '18px',
    color: colors.gray150,
  },
  variants: {
    selected: {
      true: { color: colors.primary500 },
      false: { color: colors.gray150 },
    },
  },
  defaultVariants: {
    selected: false,
  },
})

export const typeCardTitleStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
  color: colors.gray900,
  selectors: {
    [`${typeCardRecipe.classNames.variants.selected.true} &`]: {
      fontWeight: 700,
      color: colors.primary500,
    },
  },
})

export const typeCardDescStyle = style({
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
  color: colors.gray500,
  selectors: {
    [`${typeCardRecipe.classNames.variants.selected.true} &`]: {
      color: colors.primary500,
    },
  },
})

export const modalTypeCardRecipe = recipe({
  base: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '4px',
    backgroundColor: colors.white,
    border: `1px solid ${colors.gray75}`,
    borderRadius: '8px',
    padding: '12px 14px',
    cursor: 'pointer',
    textAlign: 'left',
    width: '100%',
    selectors: {
      '&:hover': {
        borderColor: colors.primary500,
      },
    },
  },
  variants: {
    selected: {
      true: {
        backgroundColor: colors.primary50,
        border: `1.5px solid ${colors.primary500}`,
      },
      false: {
        selectors: {
          '&:hover': {
            backgroundColor: colors.gray50,
          },
        },
      },
    },
  },
  defaultVariants: {
    selected: false,
  },
})

export const modalTypeCardTitleStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
})

export const modalTypeIconRecipe = recipe({
  base: {
    display: 'inline-flex',
    flexShrink: 0,
    color: colors.gray200,
  },
  variants: {
    selected: {
      true: { color: colors.primary500 },
      false: { color: colors.gray200 },
    },
  },
  defaultVariants: {
    selected: false,
  },
})

export const modalTypeNameStyle = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  color: colors.gray900,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
})

export const modalTypeNameSelectedStyle = style({
  fontSize: fontStyles.titleSm.fontSize,
  fontWeight: '700',
  color: colors.primary500,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
})

export const modalTypeDescStyle = style({
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  color: colors.gray500,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
})

export const modalTypeDescSelectedStyle = style({
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  color: colors.primary500,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
})

export const modalLabelStyle = style({
  fontSize: fontStyles.bodyLg.fontSize,
  fontWeight: fontStyles.bodyLg.fontWeight,
  color: colors.gray900,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
})

export const modalCancelStyle = style({
  selectors: {
    '&&': {
      height: '46px',
      borderRadius: '8px',
      backgroundColor: colors.gray50,
      color: colors.gray700,
      fontSize: '16px',
      fontWeight: '700',
      padding: '0 20px',
    },
  },
})

export const modalSubmitStyle = style({
  selectors: {
    '&&': {
      height: '46px',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '700',
      padding: '0 20px',
      color: colors.white,
    },
    '&&:disabled': {
      color: colors.gray300,
    },
  },
})

export const actionsStyle = style({
  display: 'flex',
  gap: '8px',
  flexShrink: 0,
})

export const labelStyle = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  color: colors.gray900,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
})

export const tagInputContainerStyle = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '6px',
  padding: '8px 12px',
  backgroundColor: colors.white,
  border: `1px solid ${colors.gray200}`,
  borderRadius: '8px',
  minHeight: '40px',
})

export const tagStyle = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '4px 8px',
  backgroundColor: colors.primary100,
  borderRadius: '4px',
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  color: colors.primary500,
  letterSpacing: '-0.03em',
})

export const tagRemoveButtonStyle = style({
  display: 'flex',
  alignItems: 'center',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: 0,
  color: colors.primary500,
  borderRadius: '8px',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
  '@media': {
    [media.phone]: {
      width: '44px',
      height: '44px',
      justifyContent: 'center',
    },
  },
})

export const tagInputStyle = style({
  flex: 1,
  minWidth: '100px',
  border: 'none',
  outline: 'none',
  background: 'none',
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  '@media': {
    [media.phone]: {
      fontSize: '16px',
      scrollMarginTop: '16px',
      scrollMarginBottom: '35vh',
    },
  },
  color: colors.gray900,
  letterSpacing: '-0.03em',
  '::placeholder': {
    color: colors.gray300,
  },
})

export const infoTitleRowStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  color: colors.primary500,
})

export const scoreInfoStyle = style({
  padding: '14px 16px',
  backgroundColor: colors.background,
  borderRadius: '8px',
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  width: '100%',
})

export const scoreInfoLineStyle = style({
  margin: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  color: colors.gray700,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
})

export const completionInfoStyle = style({
  padding: '14px 16px',
  backgroundColor: colors.background,
  borderRadius: '8px',
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  width: '100%',
})

export const completionInfoTitleStyle = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 700,
  color: colors.primary500,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
})

export const completionInfoListStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  paddingLeft: '16px',
  listStyle: 'disc',
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  color: colors.gray700,
  letterSpacing: '-0.01em',
  lineHeight: '140%',
})