import { style, styleVariants } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { media } from '@/styles/tokens/breakpoints'
import { zIndex } from '@/styles/tokens/zIndex'

const scheduleAccent = '#A9B4F5'

const sidebarBase = style({
  height: '100vh',
  backgroundColor: colors.gray900,
  display: 'flex',
  flexDirection: 'column',
  padding: '2px 0',
  position: 'fixed',
  top: 0,
  left: 0,
  overflow: 'hidden',
  transition: 'width 0.2s ease',
  zIndex: 100,
  '@media': {
    [media.phone]: {
      display: 'none',
    },
  },
})

export const sidebarStyle = styleVariants({
  expanded: [sidebarBase, { width: '240px' }],
  collapsed: [sidebarBase, { width: '64px' }],
})

export const sidebarTopStyle = styleVariants({
  expanded: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '46px 24px 56px 36px',
    gap: '8px',
  },
  collapsed: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 8px 24px',
    gap: '12px',
  },
})

export const toggleButtonStyle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '32px',
  height: '32px',
  borderRadius: '8px',
  border: 'none',
  background: 'rgba(255,255,255,0.06)',
  color: colors.gray500,
  cursor: 'pointer',
  flexShrink: 0,
  transition: 'background 0.2s, color 0.2s',
  selectors: {
    '&:hover': {
      background: 'rgba(255,255,255,0.1)',
      color: colors.white,
    },
  },
})

export const navStyle = styleVariants({
  expanded: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    gap: '8px',
    padding: '0 24px',
  },
  collapsed: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    gap: '8px',
    padding: '0 8px',
  },
})

export const navFixedStyle = style({
  flexGrow: 0,
  flexShrink: 0,
  flexBasis: 'auto',
})

const navItemBase = {
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  height: '48px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: fontStyles.titleMd.fontSize,
  fontWeight: fontStyles.titleMd.fontWeight,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  color: colors.gray600,
  textDecoration: 'none',
  transition: 'color 0.2s, background 0.2s',
  flexShrink: 0,
  selectors: {
    '&:hover': {
      color: colors.gray300,
    },
  },
} as const

export const navItemStyle = styleVariants({
  expanded: [
    navItemBase,
    {
      gap: '16px',
      padding: '0 16px',
    },
  ],
  collapsed: [
    navItemBase,
    {
      justifyContent: 'center',
      padding: 0,
      width: '100%',
    },
  ],
})

export const navItemActiveStyle = style({
  color: colors.white,
  fontWeight: fontStyles.titleMd.fontWeight,
  background: 'rgba(255,255,255,0.08)',
})

export const navLabelStyle = styleVariants({
  expanded: {
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    opacity: 1,
    transition: 'opacity 0.15s ease',
  },
  collapsed: {
    position: 'absolute',
    width: 0,
    height: 0,
    overflow: 'hidden',
    opacity: 0,
    pointerEvents: 'none',
  },
})

export const logoutButtonStyle = styleVariants({
  expanded: {
    marginBottom: '24px',
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0,
    gap: '16px',
    padding: '0 16px',
    height: '48px',
    color: colors.gray600,
    cursor: 'pointer',
    border: 'none',
    background: 'none',
    fontSize: fontStyles.titleMd.fontSize,
    fontWeight: fontStyles.titleMd.fontWeight,
    letterSpacing: '-0.03em',
    lineHeight: '140%',
    transition: 'all 0.2s',
    selectors: {
      '&:hover': {
        color: colors.gray300,
      },
    },
  },
  collapsed: {
    marginBottom: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    width: '100%',
    height: '48px',
    padding: 0,
    color: colors.gray600,
    cursor: 'pointer',
    border: 'none',
    background: 'none',
    transition: 'all 0.2s',
    selectors: {
      '&:hover': {
        color: colors.gray300,
      },
    },
  },
})

export const sidebarBottomStyle = styleVariants({
  expanded: {
    marginTop: 'auto',
    display: 'flex',
    flexDirection: 'column',
    padding: '0 24px',
    minHeight: 0,
  },
  collapsed: {
    marginTop: 'auto',
    display: 'flex',
    flexDirection: 'column',
    padding: '0 8px',
    minHeight: 0,
  },
})

export const sidebarBottomScrollStyle = style({
  flex: '1 1 auto',
  minHeight: 0,
  marginTop: 0,
  overflowY: 'auto',
})

export const scheduleStackStyle = styleVariants({
  expanded: {
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
    gap: '8px',
    marginBottom: '8px',
  },
  collapsed: {
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
    gap: '6px',
    marginBottom: '8px',
  },
})

export const scheduleCardStyle = styleVariants({
  expanded: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: '8px',
    width: '100%',
    padding: '14px 16px',
    border: 'none',
    borderRadius: '12px',
    textAlign: 'left',
    font: 'inherit',
    cursor: 'pointer',
    background: '#ffffff14',
    color: colors.white,
    flexShrink: 0,
    selectors: {
      '&:hover': {
        background: 'rgba(255,255,255,0.14)',
      },
      '&[data-open="true"]': {
        background: 'rgba(255,255,255,0.18)',
      },
    },
  },
  collapsed: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    minHeight: '36px',
    padding: '6px 2px',
    border: 'none',
    borderRadius: '10px',
    font: 'inherit',
    cursor: 'pointer',
    background: '#ffffff14',
    color: colors.white,
    flexShrink: 0,
    selectors: {
      '&:hover': {
        background: 'rgba(255,255,255,0.14)',
      },
      '&[data-open="true"]': {
        background: 'rgba(255,255,255,0.18)',
      },
    },
  },
})

export const scheduleHeadStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  width: '100%',
  minWidth: 0,
  color: scheduleAccent,
})

export const scheduleBadgeStyle = style({
  flex: '1 1 auto',
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 700,
  letterSpacing: '-0.01em',
  lineHeight: 1.4,
  color: scheduleAccent,
})

export const scheduleCountStyle = style({
  flexShrink: 0,
  padding: '1px 7px',
  borderRadius: '999px',
  background: '#A9B4F533',
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 700,
  letterSpacing: '-0.01em',
  lineHeight: 1.4,
  color: scheduleAccent,
})

export const scheduleBodyStyle = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '2px',
  minWidth: 0,
})

export const scheduleTimeStyle = style({
  fontSize: '20px',
  fontWeight: 600,
  letterSpacing: '-0.01em',
  lineHeight: 1.4,
  color: colors.white,
})

export const scheduleTimeRailStyle = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 600,
  letterSpacing: '-0.01em',
  lineHeight: 1.4,
  color: colors.white,
})

export const scheduleMetaStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  maxWidth: '100%',
  minWidth: 0,
})

export const scheduleClassStyle = style({
  flexShrink: 1,
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.primary300,
})

export const scheduleDateStyle = style({
  flexShrink: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray200,
})

export const scheduleLineButton = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  width: '100%',
  height: '40px',
  padding: '0 12px',
  border: 'none',
  borderRadius: '12px',
  background: '#ffffff14',
  color: colors.white,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 700,
  letterSpacing: '-0.03em',
  cursor: 'pointer',
  flexShrink: 0,
  selectors: {
    '&:hover': {
      background: 'rgba(255,255,255,0.14)',
    },
    '&[data-open="true"]': {
      background: 'rgba(255,255,255,0.18)',
    },
  },
})

export const scheduleListHeader = style({
  display: 'flex',
  alignItems: 'center',
  gap: '2px',
})

export const scheduleListHeading = style({
  margin: 0,
  fontSize: fontStyles.headingSm.fontSize,
  fontWeight: 700,
  letterSpacing: '-0.01em',
  lineHeight: 1.4,
  color: colors.gray900,
})

export const scheduleListCount = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '2px 8px',
  borderRadius: '999px',
  backgroundColor: colors.primary50,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 700,
  letterSpacing: '-0.01em',
  lineHeight: 1.4,
  color: colors.primary500,
})

export const scheduleListStack = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  maxHeight: '320px',
  overflowY: 'auto',
})

export const scheduleListItem = style({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  width: '100%',
  padding: '14px 2px',
  border: 'none',
  borderRadius: '12px',
  backgroundColor: 'transparent',
  textAlign: 'left',
  font: 'inherit',
  cursor: 'pointer',
  color: colors.gray500,
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
    '&[data-open="true"]': {
      backgroundColor: colors.primary50,
    },
  },
})

export const scheduleListClock = style({
  display: 'flex',
  alignItems: 'flex-start',
  flexShrink: 0,
  height: '37px',
  padding: '1px 8px',
  borderRadius: '8px',
})

export const scheduleListText = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  flex: '1 1 auto',
  minWidth: 0,
})

export const scheduleListTime = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 700,
  letterSpacing: '-0.01em',
  lineHeight: 1.4,
  color: colors.gray900,
})

export const scheduleListMetaRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  minWidth: 0,
})

export const scheduleListName = style({
  flexShrink: 1,
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.primary400,
})

export const scheduleListMeta = style({
  flexShrink: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const scheduleListPeople = style({
  flexShrink: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const scheduleListChevron = style({
  flexShrink: 0,
})

export const userCardStyle = styleVariants({
  expanded: {
    marginBottom: '8px',
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0,
    gap: '12px',
    padding: '10px 12px',
    borderRadius: '12px',
    textDecoration: 'none',
    color: colors.gray300,
    transition: 'background 0.2s, color 0.2s',
    selectors: {
      '&:hover': {
        background: 'rgba(255,255,255,0.06)',
        color: colors.white,
      },
    },
  },
  collapsed: {
    marginBottom: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    padding: '10px 0',
    borderRadius: '12px',
    textDecoration: 'none',
    color: colors.gray300,
    transition: 'background 0.2s, color 0.2s',
    selectors: {
      '&:hover': {
        background: 'rgba(255,255,255,0.06)',
        color: colors.white,
      },
    },
  },
})

export const userCardActiveStyle = style({
  background: 'rgba(255,255,255,0.08)',
  color: colors.white,
})

export const userAvatarStyle = style({
  flexShrink: 0,
  width: '36px',
  height: '36px',
  borderRadius: '50%',
  background: `linear-gradient(135deg, ${colors.primary300} 0%, ${colors.primary500} 100%)`,
  color: colors.white,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '14px',
  fontWeight: 700,
  letterSpacing: '-0.03em',
})

export const userTextWrapStyle = styleVariants({
  expanded: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    minWidth: 0,
  },
  collapsed: {
    display: 'none',
  },
})

export const userNameStyle = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 600,
  lineHeight: 1.3,
  letterSpacing: '-0.03em',
  color: 'inherit',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

export const userPlanStyle = style({
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: 1.3,
  letterSpacing: '-0.03em',
  color: colors.gray500,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

const schedulePopoverBase = style({
  position: 'fixed',
  left: 'var(--schedule-popover-x, -9999px)',
  top: 'var(--schedule-popover-y, 0px)',
  zIndex: zIndex.tooltip,
  boxSizing: 'border-box',
  maxHeight: 'calc(100dvh - 16px)',
  overflowY: 'auto',
  borderRadius: '16px',
  border: `1px solid ${colors.gray75}`,
  backgroundColor: colors.white,
  boxShadow: '0 10px 12px #14183c24',
})

export const scheduleListPopover = style([
  schedulePopoverBase,
  {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    width: '340px',
    maxWidth: 'calc(100vw - 16px)',
    padding: '20px',
  },
])

export const scheduleActionPopover = style([
  schedulePopoverBase,
  {
    width: '380px',
    maxWidth: 'calc(100vw - 16px)',
    padding: '24px',
    overflow: 'visible',
  },
])

export const scheduleActionCaret = style({
  position: 'absolute',
  top: 'var(--schedule-caret-y, 40px)',
  width: '12px',
  height: '12px',
  backgroundColor: colors.white,
  transform: 'translateY(-50%) rotate(45deg)',
  pointerEvents: 'none',
  selectors: {
    '[data-caret="left"] &': {
      left: '-7px',
      borderLeft: `1px solid ${colors.gray75}`,
      borderBottom: `1px solid ${colors.gray75}`,
    },
    '[data-caret="right"] &': {
      right: '-7px',
      borderTop: `1px solid ${colors.gray75}`,
      borderRight: `1px solid ${colors.gray75}`,
    },
  },
})

export const scheduleCloseButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  width: '24px',
  height: '24px',
  marginLeft: 'auto',
  padding: 0,
  border: 'none',
  borderRadius: '6px',
  background: 'transparent',
  color: colors.gray500,
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
  },
})

export const scheduleActionStack = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
})

export const scheduleActionHeader = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '12px',
})

export const scheduleActionTitleBlock = style({
  display: 'flex',
  flex: '1 1 auto',
  flexDirection: 'column',
  gap: '4px',
  minWidth: 0,
})

export const scheduleActionTitle = style({
  margin: 0,
  fontSize: fontStyles.headingSm.fontSize,
  fontWeight: 700,
  letterSpacing: '-0.01em',
  lineHeight: 1.4,
  color: colors.gray900,
})

export const scheduleActionSub = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  width: '100%',
  minWidth: 0,
})

export const scheduleActionMeta = style({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  minWidth: 0,
  maxWidth: '100%',
})

export const scheduleActionClass = style({
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.primary400,
})

export const scheduleActionSubject = style({
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const scheduleActionDate = style({
  flexShrink: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const scheduleActionLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  width: 'fit-content',
  padding: 0,
  border: 'none',
  background: 'transparent',
  font: 'inherit',
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray700,
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      color: colors.primary500,
    },
    '&:disabled': {
      color: colors.gray300,
      cursor: 'not-allowed',
    },
  },
})

export const scheduleActionField = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

export const scheduleActionLabel = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const scheduleActionPicker = style({
  position: 'relative',
  width: '100%',
})

export const scheduleActionInputWrap = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px',
  width: '100%',
  height: '46px',
  padding: '0 16px',
  borderRadius: '8px',
  border: `1px solid ${colors.gray100}`,
  backgroundColor: colors.white,
  color: colors.gray500,
  font: 'inherit',
  textAlign: 'left',
  cursor: 'pointer',
  selectors: {
    '&:hover:not(:disabled)': {
      borderColor: colors.primary300,
      backgroundColor: colors.gray50,
    },
    '&:active:not(:disabled)': {
      backgroundColor: colors.gray100,
    },
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: 0.6,
    },
  },
})

export const scheduleActionCalendar = style({
  flexShrink: 0,
})

export const scheduleActionInputText = style({
  flex: '1 1 auto',
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const scheduleActionInput = style({
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: 0,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
})

export const scheduleActionHint = style({
  margin: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
})

export const scheduleActionButtons = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
})

export const scheduleActionSpacer = style({
  flex: '1 1 auto',
  minWidth: '8px',
  height: '1px',
})

const scheduleActionButtonBase = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxSizing: 'border-box' as const,
  height: '36px',
  padding: '0 12px',
  borderRadius: '6px',
  fontFamily: 'inherit',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 600,
  letterSpacing: '-0.01em',
  lineHeight: 1.4,
  whiteSpace: 'nowrap' as const,
  cursor: 'pointer',
}

export const scheduleCancelButton = style({
  ...scheduleActionButtonBase,
  minWidth: '88px',
  border: `1px solid ${colors.error200}`,
  backgroundColor: colors.white,
  color: colors.error500,
  selectors: {
    '&:hover:not(:disabled)': {
      backgroundColor: colors.gray50,
    },
    '&:active:not(:disabled)': {
      backgroundColor: colors.gray100,
    },
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: 0.5,
    },
  },
})

export const scheduleSendButton = style({
  ...scheduleActionButtonBase,
  border: `1.5px solid ${colors.primary500}`,
  backgroundColor: colors.white,
  color: colors.primary500,
  selectors: {
    '&:hover:not(:disabled)': {
      backgroundColor: colors.gray50,
    },
    '&:active:not(:disabled)': {
      backgroundColor: colors.gray100,
    },
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: 0.5,
    },
  },
})

export const scheduleSaveButton = style({
  ...scheduleActionButtonBase,
  minWidth: '88px',
  border: 'none',
  backgroundColor: colors.primary500,
  color: colors.white,
  selectors: {
    '&:hover:not(:disabled)': {
      backgroundColor: colors.primary600,
    },
    '&:active:not(:disabled)': {
      backgroundColor: colors.primary800,
    },
    '&:disabled': {
      cursor: 'not-allowed',
      backgroundColor: colors.gray300,
      color: colors.gray100,
    },
  },
})

export const schedulePreview = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  padding: '10px 12px',
  borderRadius: '10px',
  backgroundColor: colors.gray50,
  maxHeight: '180px',
  overflowY: 'auto',
})

export const schedulePreviewBody = style({
  margin: 0,
  whiteSpace: 'pre-wrap',
  wordBreak: 'break-word',
  fontSize: fontStyles.bodyMd.fontSize,
  lineHeight: 1.45,
  letterSpacing: '-0.03em',
  color: colors.gray900,
})

export const schedulePreviewPeople = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  padding: '10px 12px',
  borderRadius: '10px',
  backgroundColor: colors.gray50,
  maxHeight: '140px',
  overflowY: 'auto',
})

export const schedulePreviewNames = style({
  margin: 0,
  wordBreak: 'break-word',
  fontSize: fontStyles.bodyMd.fontSize,
  lineHeight: 1.45,
  letterSpacing: '-0.03em',
  color: colors.gray900,
})

export const schedulePreviewChannels = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '6px',
})

export const schedulePreviewChannel = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '6px 10px',
  borderRadius: '8px',
  border: `1px solid ${colors.gray100}`,
  backgroundColor: colors.white,
  color: colors.gray500,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.titleSm.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
})

export const schedulePreviewChannelOn = style({
  borderColor: colors.primary200,
  backgroundColor: colors.primary50,
  color: colors.primary500,
})

export const schedulePreviewLine = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.03em',
  color: colors.gray900,
})
