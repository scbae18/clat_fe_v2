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
  gap: '20px',
})

export const split = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  minWidth: 0,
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
  gap: '1px',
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
  position: 'relative',
  '@media': {
    [media.desktop]: {
      flex: '375 1 0',
      borderTop: 'none',
      borderLeft: '1px solid #EDEDF2',
      paddingTop: '6px',
      paddingLeft: '10px',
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

export const monthTitle = style({
  fontWeight: 700,
  letterSpacing: '-0.18px',
})

export const monthHeading = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  minWidth: 0,
})

export const calendarIconButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '24px',
  height: '24px',
  padding: 0,
  border: 'none',
  background: 'transparent',
  color: colors.gray900,
  cursor: 'pointer',
  flexShrink: 0,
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
    },
  },
})

export const paneTitle = style({
  fontWeight: 700,
  letterSpacing: '-0.14px',
})

export const nav = style({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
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
  borderRadius: '8px',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
})

export const todayButton = style({
  border: 'none',
  background: 'transparent',
  padding: '4px 8px',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray500,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
})

export const addButton = style({
  border: 'none',
  background: 'transparent',
  padding: '4px 8px',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.primary500,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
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
    minHeight: '38px',
    '@media': {
      [media.phone]: {
        minHeight: '44px',
      },
    },
    padding: '6px 0',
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
            width: '44px',
            maxWidth: '44px',
            height: '44px',
            minHeight: '44px',
          },
        },
        margin: '0 auto',
        borderRadius: '999px',
        backgroundColor: colors.primary500,
        color: colors.white,
        fontWeight: 600,
      },
      false: {
        selectors: {
          '&:hover': {
            backgroundColor: colors.gray50,
          },
        },
      },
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

export const dayDots = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '2px',
  height: '4px',
})

export const dot = recipe({
  base: {
    width: '4px',
    height: '4px',
    borderRadius: '999px',
    flexShrink: 0,
  },
  variants: {
    tone: {
      lesson: { background: colors.primary500 },
      consult: { background: colors.success500 },
      notice: { background: colors.warning500 },
      exam: { background: colors.error500 },
      other: { background: colors.gray600 },
    },
    selected: {
      true: { boxShadow: `0 0 0 1px ${colors.white}` },
      false: {},
    },
  },
  defaultVariants: {
    tone: 'lesson',
    selected: false,
  },
})

export const dotSpacer = style({
  width: '4px',
  height: '4px',
})

export const dayBlank = style({
  minHeight: '38px',
})

export const dayHead = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px',
  minHeight: '25px',
})

export const upcoming = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '13px',
})

export const todaySummary = style({
  margin: '4px 0 0',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray600,
})

export const upcomingEmpty = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray500,
})

export const todayScroll = style({
  overflowY: 'auto',
  maxHeight: '200px',
  minHeight: 0,
})

export const upcomingPane = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  borderTop: '1px solid #EDEDF2',
  paddingTop: '20px',
})

export const upcomingItem = style({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  boxSizing: 'border-box',
  minHeight: '40px',
  padding: '5px 0',
  borderBottom: '1px solid #EDEDF2',
})

export const upcomingLead = style({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  flexShrink: 0,
})

export const upcomingDate = style({
  flexShrink: 0,
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.primary500,
})

export const upcomingDateDone = style([
  upcomingDate,
  {
    color: colors.gray500,
    textDecoration: 'line-through',
  },
])

export const eventCopy = style({
  flex: '1 1 auto',
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
})

export const eventTitleLine = style({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray700,
})

export const eventTitleDone = style([
  eventTitleLine,
  {
    color: colors.gray500,
    textDecoration: 'line-through',
  },
])

export const eventAudience = style({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray500,
})

export const eventAudienceDone = style([
  eventAudience,
  {
    textDecoration: 'line-through',
  },
])

export const list = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  margin: 0,
  padding: 0,
  listStyle: 'none',
})

export const upcomingList = style([
  list,
  {
    gap: 0,
  },
])

export const eventMain = style({
  flex: '1 1 auto',
  minWidth: 0,
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
})

export const eventDate = style({
  flexShrink: 0,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.primary500,
})

export const eventDateDone = style([
  eventDate,
  {
    color: colors.gray500,
    textDecoration: 'line-through',
  },
])

export const eventBody = style({
  flex: '1 1 auto',
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray700,
})

export const eventBodyDone = style([
  eventBody,
  {
    color: colors.gray500,
    textDecoration: 'line-through',
  },
])

export const item = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '10px',
  padding: '12px 0',
  background: 'transparent',
  borderBottom: '1px solid #EDEDF2',
})

const rowAction = {
  border: 'none',
  height: '29px',
  borderRadius: '6px',
  padding: '6px 0',
  cursor: 'pointer',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
} as const

export const editLink = style({
  ...rowAction,
  background: 'transparent',
  paddingLeft: '4px',
  paddingRight: '4px',
  borderRadius: '6px',
  color: colors.primary500,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
})

export const deleteButton = style({
  ...rowAction,
  background: colors.gray50,
  paddingLeft: '12px',
  paddingRight: '12px',
  color: colors.gray700,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray100,
    },
  },
})

export const detailButton = style({
  alignSelf: 'flex-end',
  marginTop: 'auto',
  border: 'none',
  background: 'transparent',
  padding: 0,
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray900,
  borderRadius: '6px',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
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

export const checkLine = style({
  marginTop: '2px',
})

export const struck = style({
  textDecoration: 'line-through',
})

export const note = style({
  margin: 0,
})

export const dialog = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
})

export const dialogDetail = style({
  minHeight: '562px',
  gap: '20px',
})

export const formStack = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
})

export const formColumn = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  minWidth: 0,
})

export const dialogSplit = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
  gap: '32px',
  alignItems: 'start',
  '@media': {
    [media.phone]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const targetBlock = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
})

export const targetSummary = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
})

export const targetNames = style({
  margin: 0,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray600,
})

export const targetPicker = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
})

export const formActions = style({
  display: 'flex',
  gap: '8px',
  width: '100%',
  marginTop: '24px',
})

export const formActionsDetail = style({
  justifyContent: 'flex-end',
  marginTop: '20px',
})

const formActionButton = {
  height: '46px',
  padding: '12px 20px',
  border: 'none',
  borderRadius: '8px',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '16px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.16px',
  cursor: 'pointer',
  selectors: {
    '&:focus-visible': {
      outline: `2px solid ${colors.primary500}`,
      outlineOffset: '2px',
    },
  },
} as const

export const formCancelRecipe = recipe({
  base: {
    ...formActionButton,
    backgroundColor: colors.gray50,
    color: colors.gray700,
    selectors: {
      ...formActionButton.selectors,
      '&:hover': {
        backgroundColor: colors.gray100,
      },
    },
  },
  variants: {
    layout: {
      panel: {
        flex: '1 1 0',
        minWidth: 0,
      },
      detail: {
        width: '104px',
        flex: '0 0 104px',
      },
    },
  },
  defaultVariants: {
    layout: 'panel',
  },
})

export const formSaveRecipe = recipe({
  base: formActionButton,
  variants: {
    layout: {
      panel: {
        flex: '1 1 0',
        minWidth: 0,
      },
      detail: {
        width: '104px',
        flex: '0 0 104px',
      },
    },
    enabled: {
      true: {
        backgroundColor: colors.primary500,
        color: colors.white,
        selectors: {
          '&:hover': {
            backgroundColor: colors.primary600,
          },
          '&:active': {
            backgroundColor: colors.primary800,
          },
          '&:focus-visible': {
            outline: `2px solid ${colors.primary500}`,
            outlineOffset: '2px',
          },
        },
      },
      false: {
        backgroundColor: colors.disabledBg,
        color: colors.gray300,
        cursor: 'not-allowed',
        selectors: {
          '&:focus-visible': {
            outline: `2px solid ${colors.primary500}`,
            outlineOffset: '2px',
          },
        },
      },
    },
  },
  defaultVariants: {
    layout: 'panel',
    enabled: false,
  },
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
  borderRadius: '8px',
  ':hover': {
    backgroundColor: colors.gray50,
  },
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
  borderRadius: '8px',
  '@media': {
    [media.phone]: {
      width: '44px',
      height: '44px',
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
  ':hover': {
    backgroundColor: colors.gray50,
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
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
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

export const dateLabelRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
})

export const swatches = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
})

export const swatch = recipe({
  base: {
    width: '22px',
    height: '22px',
    padding: 0,
    borderRadius: '50%',
    border: '1.5px solid transparent',
    background: 'transparent',
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
    flexShrink: 0,
    '::before': {
      content: '""',
      width: '14px',
      height: '14px',
      borderRadius: '50%',
    },
  },
  variants: {
    tone: {
      lesson: { '::before': { background: colors.primary500 } },
      consult: { '::before': { background: colors.success500 } },
      notice: { '::before': { background: colors.warning500 } },
      exam: { '::before': { background: colors.error500 } },
      other: { '::before': { background: colors.gray600 } },
    },
    selected: {
      true: {},
      false: {},
    },
  },
  compoundVariants: [
    { variants: { tone: 'lesson', selected: true }, style: { borderColor: colors.primary500 } },
    { variants: { tone: 'consult', selected: true }, style: { borderColor: colors.success500 } },
    { variants: { tone: 'notice', selected: true }, style: { borderColor: colors.warning500 } },
    { variants: { tone: 'exam', selected: true }, style: { borderColor: colors.error500 } },
    { variants: { tone: 'other', selected: true }, style: { borderColor: colors.gray600 } },
  ],
  defaultVariants: {
    tone: 'lesson',
    selected: false,
  },
})

export const formDateButton = style({
  width: '100%',
  height: '46px',
  padding: '12px 14px',
  border: `1px solid ${colors.gray80}`,
  borderRadius: '8px',
  justifyContent: 'space-between',
  fontSize: '14px',
  fontWeight: 500,
  letterSpacing: '-0.14px',
  color: colors.gray900,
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
  height: '96px',
  padding: '12px 14px',
  border: `1px solid ${colors.gray80}`,
  borderRadius: '8px',
  backgroundColor: colors.white,
  color: colors.gray900,
  fontWeight: 500,
  letterSpacing: '-0.14px',
  resize: 'none',
  selectors: {
    '&::placeholder': {
      color: colors.gray500,
      fontWeight: 500,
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

export const bodyInputTall = style([
  bodyInput,
  {
    height: '260px',
  },
])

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
  maxHeight: '248px',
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

export const checkOff = style({
  flexShrink: 0,
  width: '16px',
  height: '16px',
  boxSizing: 'border-box',
  border: `1.5px solid ${colors.gray200}`,
  borderRadius: '4px',
  backgroundColor: colors.white,
})

export const checkOn = style({
  flexShrink: 0,
  display: 'block',
  width: '16px',
  height: '16px',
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
  alignItems: 'center',
  flexShrink: 0,
  gap: '12px',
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
  transition: 'color 200ms ease',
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

export const scheduleShell = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  minHeight: '560px',
  overflow: 'visible',
})

export const scheduleHeader = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  minHeight: '32px',
})

export const scheduleTitle = style({
  fontWeight: 600,
  lineHeight: 1.3,
  letterSpacing: '-0.24px',
  color: colors.gray900,
})

export const scheduleClose = style({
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

export const viewToggle = style({
  position: 'absolute',
  left: '50%',
  top: '2px',
  transform: 'translateX(-50%)',
  display: 'flex',
  gap: '4px',
  padding: '3px',
  borderRadius: '999px',
  background: '#F6F7FB',
})

export const viewOption = recipe({
  base: {
    border: 'none',
    borderRadius: '999px',
    padding: '2px 15px',
    background: 'transparent',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 500,
    lineHeight: 1.4,
    letterSpacing: '-0.12px',
    color: colors.gray500,
    transition: 'background 180ms ease, color 180ms ease',
  },
  variants: {
    active: {
      true: {
        background: colors.white,
        color: colors.primary500,
        fontWeight: 700,
        boxShadow: '0 18px 44px rgba(28, 42, 140, 0.08)',
      },
      false: {},
    },
  },
  defaultVariants: { active: false },
})

export const scheduleToolbar = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px',
})

export const scheduleNav = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  minWidth: 0,
})

export const scheduleNavIcon = style({
  width: '24px',
  height: '24px',
  padding: 0,
  border: 'none',
  background: 'transparent',
  color: colors.gray900,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  flexShrink: 0,
  borderRadius: '8px',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
})

export const scheduleRange = style({
  margin: 0,
  width: '276px',
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  color: colors.gray900,
  textAlign: 'center',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
})

export const scheduleToday = style({
  height: '29px',
  padding: '6px 12px',
  border: `1px solid ${colors.gray100}`,
  borderRadius: '6px',
  background: colors.white,
  cursor: 'pointer',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray700,
  flexShrink: 0,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
})

export const scheduleAdd = style({
  width: '24px',
  height: '24px',
  padding: 0,
  border: 'none',
  borderRadius: '999px',
  background: colors.primary400,
  color: colors.white,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  flexShrink: 0,
})

export const monthBoard = style({
  border: '1px solid #EDEDF2',
  borderRadius: '8px',
  overflow: 'hidden',
})

export const monthWeekdays = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
  background: colors.gray50,
})

export const monthWeekday = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '8px 0',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray600,
})

export const monthWeekdaySunday = style({
  color: colors.error500,
})

export const monthWeek = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
})

export const monthCell = recipe({
  base: {
    height: '104px',
    padding: '6px',
    borderTop: '1px solid #EDEDF2',
    background: colors.white,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '4px',
    textAlign: 'left',
    overflow: 'hidden',
    selectors: {
      '&:not(:nth-child(7n + 1))': {
        borderLeft: '1px solid #EDEDF2',
      },
    },
  },
  variants: {
    today: {
      true: { background: colors.primary50 },
      false: {},
    },
  },
  defaultVariants: { today: false },
})

export const monthNum = recipe({
  base: {
    width: '24px',
    height: '24px',
    borderRadius: '12px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: 700,
    lineHeight: 1.4,
    letterSpacing: '-0.12px',
    color: colors.gray900,
  },
  variants: {
    tone: {
      default: {},
      today: { background: colors.primary500, color: colors.white },
      sunday: { color: colors.error500 },
      outside: { color: colors.gray300 },
    },
  },
  defaultVariants: { tone: 'default' },
})

export const monthChip = recipe({
  base: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
    padding: '2px 6px',
    border: 'none',
    borderRadius: '4px',
    mixBlendMode: 'multiply',
    cursor: 'pointer',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontFamily: 'Pretendard, sans-serif',
    fontSize: '12px',
    fontWeight: 500,
    lineHeight: 1.4,
    letterSpacing: '-0.12px',
    textAlign: 'left',
  },
  variants: {
    tone: {
      lesson: { background: colors.primary100, color: colors.primary500 },
      consult: { background: colors.success50, color: colors.success500 },
      notice: { background: colors.warning50, color: colors.warning500 },
      exam: { background: colors.error50, color: colors.error500 },
      other: { background: colors.gray50, color: colors.gray600 },
    },
    done: {
      true: { opacity: 0.5 },
      false: {},
    },
  },
  defaultVariants: { tone: 'lesson', done: false },
})

export const monthMore = style({
  padding: 0,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray500,
})

export const weekBoard = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
  border: '1px solid #EDEDF2',
  borderRadius: '8px',
  overflow: 'hidden',
  minHeight: '461px',
})

export const weekColumn = recipe({
  base: {
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    background: colors.white,
    selectors: {
      '&:not(:first-child)': {
        borderLeft: '1px solid #EDEDF2',
      },
    },
  },
  variants: {
    today: {
      true: { background: colors.primary50 },
      false: {},
    },
  },
  defaultVariants: { today: false },
})

export const weekHead = style({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  boxSizing: 'border-box',
  height: '41px',
  paddingLeft: '10px',
  borderBottom: '1px solid #EDEDF2',
})

export const weekDate = style({
  fontSize: '14px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray900,
})

export const weekDateSunday = style({
  color: colors.error500,
})

export const weekWeekday = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray500,
})

export const weekTodayNum = style({
  width: '24px',
  height: '24px',
  borderRadius: '12px',
  background: colors.primary500,
  color: colors.white,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
})

export const weekItems = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  padding: '8px',
  minHeight: '420px',
})

export const weekCard = recipe({
  base: {
    width: '100%',
    padding: '8px 8px 8px 10px',
    border: 'none',
    borderLeft: '3px solid transparent',
    background: 'transparent',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '2px',
    textAlign: 'left',
    cursor: 'pointer',
    fontFamily: 'Pretendard, sans-serif',
  },
  variants: {
    tone: {
      lesson: { background: colors.primary100, borderLeftColor: colors.primary500, color: colors.primary500 },
      consult: { background: colors.success50, borderLeftColor: colors.success500, color: colors.success500 },
      notice: { background: colors.warning50, borderLeftColor: colors.warning500, color: colors.warning500 },
      exam: { background: colors.error50, borderLeftColor: colors.error500, color: colors.error500 },
      other: { background: colors.gray50, borderLeftColor: colors.gray600, color: colors.gray600 },
    },
    done: {
      true: { opacity: 0.5 },
      false: {},
    },
    selected: {
      true: { boxShadow: '0 2px 6px rgba(59, 82, 204, 0.25)' },
      false: {},
    },
  },
  defaultVariants: { tone: 'lesson', done: false, selected: false },
})

export const weekCardTitle = style({
  width: '100%',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  wordBreak: 'break-word',
})

export const weekCardMeta = style({
  width: '100%',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray700,
})

export const dayBoard = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  minHeight: '420px',
})

export const dayCount = style({
  margin: 0,
  paddingBottom: '4px',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray600,
})

export const dayRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '14px 16px',
  borderBottom: '1px solid #EDEDF2',
  background: colors.white,
})

export const dayRowDone = style({
  opacity: 0.3,
})

export const dayText = style({
  flex: '1 1 auto',
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
})

export const dayTitle = recipe({
  base: {
    margin: 0,
    fontSize: '14px',
    fontWeight: 700,
    lineHeight: 1.4,
    letterSpacing: '-0.14px',
    color: colors.gray900,
    wordBreak: 'break-word',
  },
  variants: {
    done: {
      true: { textDecoration: 'line-through' },
      false: {},
    },
  },
  defaultVariants: { done: false },
})

export const dayMeta = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray500,
})

export const dayActions = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  flexShrink: 0,
})

export const textLink = style({
  height: '29px',
  padding: '6px 4px',
  border: 'none',
  borderRadius: '6px',
  background: 'transparent',
  cursor: 'pointer',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.primary500,
})

export const quietButton = style({
  height: '29px',
  padding: '6px 12px',
  border: 'none',
  borderRadius: '6px',
  background: colors.gray50,
  cursor: 'pointer',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '12px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray700,
})

export const popover = recipe({
  base: {
    position: 'absolute',
    zIndex: 2,
    top: '48px',
    width: '320px',
    maxWidth: 'calc(100% - 16px)',
    padding: '18px',
    border: '1px solid #EDEDF2',
    borderRadius: '12px',
    background: colors.white,
    boxShadow: '0 12px 25px rgba(26, 31, 64, 0.08)',
    fontFamily: 'Pretendard, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  variants: {
    column: {
      0: { left: 'calc(100% / 7)' },
      1: { left: 'calc(100% / 7 * 2)' },
      2: { left: 'calc(100% / 7 * 3)' },
      3: { left: 'calc(100% / 7 * 3 - 320px)' },
      4: { left: 'calc(100% / 7 * 4 - 320px)' },
      5: { left: 'calc(100% / 7 * 5 - 320px)' },
      6: { left: 'calc(100% / 7 * 6 - 320px)' },
    },
    place: {
      r0: { top: '35px' },
      r1: { top: '139px' },
      r2: { top: '243px' },
      r3: { top: '347px' },
      r4: { top: '451px' },
      r5: { top: '555px' },
      b0: { top: 'auto', bottom: '0' },
      b1: { top: 'auto', bottom: '104px' },
    },
  },
  defaultVariants: { column: 0 },
})

export const popoverTitleRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
})

export const popoverDot = recipe({
  base: {
    width: '10px',
    height: '10px',
    borderRadius: '999px',
    flexShrink: 0,
  },
  variants: {
    tone: {
      lesson: { background: colors.primary500 },
      consult: { background: colors.success500 },
      notice: { background: colors.warning500 },
      exam: { background: colors.error500 },
      other: { background: colors.gray600 },
    },
  },
  defaultVariants: { tone: 'lesson' },
})

export const popoverTitle = style({
  margin: 0,
  flex: '1 1 auto',
  minWidth: 0,
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.18px',
  color: colors.gray900,
  wordBreak: 'break-word',
})

export const popoverDate = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray600,
})

export const popoverRule = style({
  height: '1px',
  background: '#EDEDF2',
})

export const popoverRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
})

export const popoverLabel = style({
  width: '36px',
  flexShrink: 0,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray500,
})

export const popoverValue = style({
  margin: 0,
  flex: '1 1 auto',
  minWidth: 0,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.14px',
  color: colors.gray900,
  wordBreak: 'break-word',
})

export const popoverTag = style({
  display: 'inline-flex',
  alignItems: 'center',
  height: '23px',
  padding: '3px 8px',
  borderRadius: '4px',
  background: colors.primary50,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.primary500,
})

export const popoverFooter = style({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '6px',
})

export const scheduleStage = style({
  position: 'relative',
})

export const scheduleBack = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: 0,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  color: colors.gray900,
})

export const scheduleContext = style({
  margin: 0,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.12px',
  color: colors.gray500,
})
