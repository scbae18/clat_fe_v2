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
  '@media': {
    [media.phone]: {
      width: '44px',
      height: '44px',
    },
  },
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
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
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
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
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
    '@media': {
      [media.phone]: {
        minHeight: '44px',
      },
    },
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
        '@media': {
          [media.phone]: {
            width: '100%',
            maxWidth: '44px',
            height: '44px',
            minHeight: '44px',
          },
        },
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

export const dialog = style({
  display: 'flex',
  flexDirection: 'column',
})

export const dialogHeader = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  padding: '28px 28px 16px',
})

export const dialogTitleRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
})

export const dialogTitle = style({
  margin: 0,
  letterSpacing: '-0.01em',
  lineHeight: '1.3',
})

export const closeButton = style({
  marginLeft: 'auto',
  display: 'inline-flex',
  padding: 0,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  ':focus-visible': {
    outline: `2px solid ${colors.primary500}`,
    outlineOffset: '2px',
  },
})

export const dateNav = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
})

export const navChevron = style({
  display: 'inline-flex',
  padding: 0,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  '@media': {
    [media.phone]: {
      width: '44px',
      height: '44px',
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
  ':focus-visible': {
    outline: `2px solid ${colors.primary500}`,
    outlineOffset: '2px',
  },
})

export const navChevronBack = style({
  transform: 'rotate(180deg)',
})

export const dateLabel = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: '1.4',
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const todayChip = style({
  height: '24px',
  padding: '0 8px',
  border: `1px solid ${colors.gray100}`,
  borderRadius: '4px',
  backgroundColor: colors.white,
  color: colors.gray700,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '12px',
  fontWeight: 500,
  letterSpacing: '-0.01em',
  cursor: 'pointer',
  '@media': {
    [media.phone]: {
      height: '44px',
      minHeight: '44px',
    },
  },
})

export const taskBlock = style({
  padding: '0 28px',
})

export const taskGroupTitle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  margin: 0,
  padding: '16px 0 6px',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: '1.4',
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const taskCount = style({
  color: colors.primary500,
})

export const taskItem = style({
  display: 'flex',
  alignItems: 'center',
  gap: '14px',
  width: '100%',
  padding: '14px 0',
  border: 'none',
  borderTop: `1px solid ${colors.gray100}`,
  background: 'transparent',
  textAlign: 'left',
  cursor: 'pointer',
  font: 'inherit',
})

export const taskItemLast = style({
  borderBottom: `1px solid ${colors.gray100}`,
})

export const taskText = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '4px',
  minWidth: 0,
})

export const taskChips = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '4px',
})

export const taskChip = style({
  display: 'inline-flex',
  alignItems: 'center',
  height: '23px',
  padding: '0 8px',
  borderRadius: '4px',
  backgroundColor: colors.primary50,
  color: colors.primary500,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '1.4',
  letterSpacing: '-0.01em',
  selectors: {
    '&[data-done="true"]': {
      backgroundColor: colors.gray50,
      color: colors.gray500,
    },
  },
})

export const taskBody = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '1.4',
  letterSpacing: '-0.01em',
  color: colors.gray600,
  selectors: {
    '&[data-done="true"]': {
      color: colors.gray200,
    },
  },
})

export const composer = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  padding: '23px 28px 16px',
})

export const composerPanel = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
  gap: '14px',
  padding: '23px 14px 14px',
  borderRadius: '10px',
  backgroundColor: colors.background,
  '@media': {
    [media.phone]: {
      gridTemplateColumns: '1fr',
    },
  },
})

export const form = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
  minWidth: 0,
})

export const field = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
})

export const dateField = style({
  position: 'relative',
})

export const dateText = style({
  position: 'absolute',
  zIndex: 1,
  left: '14px',
  top: '50%',
  transform: 'translateY(-50%)',
  color: colors.gray900,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: '1.4',
  letterSpacing: '-0.01em',
  pointerEvents: 'none',
})

export const dateInput = style({
  position: 'relative',
  height: '46px',
  '@media': {
    [media.phone]: {
      fontSize: '16px',
    },
  },
  padding: '12px 40px 12px 14px',
  border: `1px solid ${colors.gray80}`,
  color: 'transparent',
  fontWeight: 500,
  selectors: {
    '&::-webkit-datetime-edit': {
      color: 'transparent',
    },
    '&::-webkit-calendar-picker-indicator': {
      position: 'absolute',
      right: 0,
      width: '40px',
      height: '100%',
      margin: 0,
      padding: 0,
      opacity: 0,
      cursor: 'pointer',
    },
  },
})

export const dateIcon = style({
  position: 'absolute',
  top: '15px',
  right: '15px',
  width: '16px',
  height: '16px',
  color: colors.gray700,
  pointerEvents: 'none',
})

export const bodyInput = style({
  height: '229px',
  padding: '12px 14px',
  border: `1px solid ${colors.gray80}`,
  backgroundColor: colors.white,
  color: colors.gray900,
  fontWeight: 500,
  resize: 'none',
  '@media': {
    [media.phone]: {
      fontSize: '16px',
      scrollMarginTop: '16px',
      scrollMarginBottom: '35vh',
    },
  },
})

export const searchInput = style({
  height: '46px',
  padding: '12px 14px',
  border: `1px solid ${colors.gray80}`,
  color: colors.gray900,
  fontSize: '12px',
  fontWeight: 500,
  letterSpacing: '-0.01em',
  '@media': {
    [media.phone]: {
      fontSize: '16px',
      scrollMarginTop: '16px',
      scrollMarginBottom: '35vh',
      selectors: {
        '&::placeholder': {
          fontSize: '16px',
        },
      },
    },
  },
  selectors: {
    '&::placeholder': {
      color: colors.gray500,
      fontSize: '12px',
      fontWeight: 500,
    },
  },
})

export const students = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  maxHeight: '204px',
  overflowY: 'auto',
})

export const studentButton = style({
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '8px',
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
  borderRadius: '6px',
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  textAlign: 'left',
  font: 'inherit',
  ':focus-visible': {
    outline: `2px solid ${colors.primary500}`,
    outlineOffset: '2px',
  },
  selectors: {
    '&[aria-pressed="true"]': {
      padding: '9px 8px',
      backgroundColor: colors.primary50,
    },
  },
})

export const studentName = style({
  flexShrink: 0,
  fontWeight: 700,
})

export const studentMeta = style({
  flex: '1 1 0',
  minWidth: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
})

export const studentSchool = style({
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

export const studentClass = style({
  flexShrink: 0,
  maxWidth: '40%',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '1.4',
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const checkOn = style({
  color: colors.primary500,
  flexShrink: 0,
})

export const checkIconOff = style({
  color: colors.gray200,
  flexShrink: 0,
})

export const checkOff = style({
  flexShrink: 0,
  width: '16px',
  height: '16px',
  boxSizing: 'border-box',
  border: '1.5px solid #C8CAD6',
  borderRadius: '4px',
  backgroundColor: colors.white,
})

export const dialogFooter = style({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '20px',
  padding: '0 28px calc(16px + env(safe-area-inset-bottom, 0px))',
  backgroundColor: colors.white,
})

export const textAction = style({
  padding: 0,
  border: 'none',
  background: 'transparent',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: '1.4',
  letterSpacing: '-0.01em',
  cursor: 'pointer',
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      minHeight: '44px',
    },
  },
})

export const cancelAction = style({
  color: colors.gray300,
})

export const saveAction = style({
  color: colors.primary500,
  selectors: {
    '&:disabled': {
      color: colors.gray300,
      cursor: 'not-allowed',
    },
  },
})

export const itemActions = style({
  display: 'flex',
  flexShrink: 0,
  gap: '4px',
})

export const targetTabs = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '20px',
})

export const targetTab = style({
  padding: 0,
  border: 'none',
  background: 'none',
  cursor: 'pointer',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '1.4',
  letterSpacing: '-0.01em',
  color: colors.gray500,
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
  ':focus-visible': {
    outline: `2px solid ${colors.primary500}`,
    outlineOffset: '2px',
  },
})

export const targetTabActive = style({
  fontWeight: 700,
  color: colors.primary500,
})
