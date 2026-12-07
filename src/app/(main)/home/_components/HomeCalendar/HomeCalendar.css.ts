import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'

export const card = style({
  minWidth: 0,
  background: colors.white,
  border: '1px solid #EDEDF2',
  borderRadius: '16px',
  padding: '20px',
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  '@media': {
    [media.desktop]: {
      flexDirection: 'row',
      alignItems: 'stretch',
    },
  },
})

export const monthPane = style({
  flex: '1 1 auto',
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  '@media': {
    [media.desktop]: {
      flex: '383 1 0',
    },
  },
})

export const eventPane = style({
  flex: '1 1 auto',
  minWidth: 0,
  borderTop: '1px solid #EDEDF2',
  paddingTop: '12px',
  display: 'flex',
  flexDirection: 'column',
  gap: '13px',
  '@media': {
    [media.desktop]: {
      flex: '375 1 0',
      borderTop: 'none',
      borderLeft: '1px solid #EDEDF2',
      paddingTop: '11px',
      paddingLeft: '22px',
    },
  },
})

export const header = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px',
  padding: '0 10px 0 20px',
})

export const headingReset = style({
  margin: 0,
  whiteSpace: 'nowrap',
})

export const nav = style({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  flexShrink: 0,
})

export const navIcon = style({
  width: '24px',
  height: '24px',
  padding: 0,
  border: 'none',
  background: 'transparent',
  color: colors.gray500,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
})

export const todayButton = style({
  border: 'none',
  background: 'transparent',
  padding: 0,
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray500,
})

export const addButton = style({
  border: 'none',
  background: 'transparent',
  padding: 0,
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.primary500,
})

export const weekdays = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
  gap: '0',
  padding: '4px 0',
})

export const weekday = style({
  textAlign: 'center',
})

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
  gap: '0',
  padding: '0',
})

export const day = recipe({
  base: {
    border: 'none',
    background: 'transparent',
    borderRadius: '8px',
    minHeight: '32px',
    padding: '4px 0',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '2px',
    color: colors.gray900,
    fontFamily: 'Pretendard, sans-serif',
    fontSize: '14px',
    fontWeight: 500,
    letterSpacing: '-0.14px',
    lineHeight: '140%',
    ':focus-visible': {
      outline: `2px solid ${colors.primary500}`,
      outlineOffset: '1px',
    },
  },
  variants: {
    outside: {
      true: { color: colors.gray300 },
      false: {},
    },
    selected: {
      true: {
        width: '36px',
        height: '36px',
        minHeight: '36px',
        margin: '0 auto',
        borderRadius: '20px',
        backgroundColor: colors.primary500,
        color: colors.white,
        fontWeight: 600,
      },
      false: {},
    },
    today: {
      true: {},
      false: {},
    },
    sunday: {
      true: { color: colors.error500 },
      false: {},
    },
  },
  compoundVariants: [
    {
      variants: { selected: true, outside: true },
      style: { color: colors.white },
    },
    {
      variants: { selected: true, sunday: true },
      style: { color: colors.white },
    },
  ],
})

export const dot = style({
  width: '4px',
  height: '4px',
  borderRadius: '999px',
  background: colors.primary500,
})

export const dotOn = style({
  width: '4px',
  height: '4px',
  borderRadius: '999px',
  background: colors.white,
})

export const dotSpacer = style({
  width: '4px',
  height: '4px',
})

export const dayHead = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px',
  padding: '8px 12px 0',
})

export const list = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  margin: 0,
  padding: '0 12px 12px',
  listStyle: 'none',
})

export const item = style({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  padding: '0',
  background: 'transparent',
})

export const editButton = style({
  border: 'none',
  background: 'transparent',
  padding: 0,
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray200,
})

export const itemBodyButton = style({
  flex: 1,
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '2px',
  padding: 0,
  border: 'none',
  background: 'transparent',
  textAlign: 'left',
  cursor: 'pointer',
  wordBreak: 'break-word',
})

export const checkButton = style({
  display: 'inline-flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  padding: 0,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
})

export const struck = style({
  textDecoration: 'line-through',
})

export const note = style({
  margin: 0,
  padding: '0 12px 12px',
})

export const modalTitle = style({
  marginBottom: '36px',
})

export const fieldGroup = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '36px',
  marginBottom: '48px',
})

export const field = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
})

export const students = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  maxHeight: '240px',
  overflowY: 'auto',
})

export const studentButton = recipe({
  base: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    borderRadius: '8px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    textAlign: 'left',
    font: 'inherit',
    ':hover': {
      backgroundColor: colors.gray50,
    },
    ':focus-visible': {
      outline: `2px solid ${colors.primary500}`,
      outlineOffset: '2px',
    },
  },
  variants: {
    selected: {
      true: {
        backgroundColor: colors.primary50,
        ':hover': { backgroundColor: colors.primary100 },
      },
      false: {},
    },
  },
})

export const checkOn = style({
  color: colors.primary500,
  flexShrink: 0,
})

export const checkOff = style({
  color: colors.gray200,
  flexShrink: 0,
})

export const actions = style({
  display: 'flex',
  gap: '8px',
})

export const itemActions = style({
  display: 'flex',
  flexShrink: 0,
  gap: '4px',
})

export const targetTabs = style({
  display: 'flex',
  alignItems: 'center',
  gap: '20px',
  borderBottom: `1px solid ${colors.gray100}`,
  paddingBottom: '12px',
})

export const targetTab = style({
  background: 'none',
  border: 'none',
  padding: '0 0 10px',
  marginBottom: '-13px',
  cursor: 'pointer',
  borderBottom: '2px solid transparent',
  ':focus-visible': {
    outline: `2px solid ${colors.primary500}`,
    outlineOffset: '2px',
  },
})

export const targetTabActive = style({
  borderBottomColor: colors.primary500,
})
