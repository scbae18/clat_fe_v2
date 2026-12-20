import { keyframes, style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { phoneTextRules, truncateRules } from '@/styles/tokens/textOverflow'
import { media } from '@/styles/tokens/breakpoints'

const chartEnter = keyframes({
  '0%': { opacity: 0, transform: 'translateY(10px)' },
  '100%': { opacity: 1, transform: 'translateY(0)' },
})

export const pageRoot = style({
  width: '100%',
  maxWidth: '1200px',
  '@media': {
    [media.phone]: {
      wordBreak: 'keep-all',
      overflowWrap: 'break-word',
    },
  },
})

export const headerRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  // 뒤로가기 버튼이 40px라, 그 세로 중앙을 사이드바 접기 버튼과 맞춘다.
  marginTop: '-4px',
  marginBottom: '32px',
  '@media': {
    [media.phone]: {
      marginTop: 0,
      marginBottom: '20px',
      minWidth: 0,
      flexWrap: 'wrap',
    },
  },
})

export const backButton = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '40px',
  height: '40px',
  padding: 0,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  borderRadius: '8px',
  ':hover': {
    background: colors.gray50,
  },
  '@media': {
    [media.phone]: {
      width: '44px',
      height: '44px',
    },
  },
})

export const pageTitle = style({
  fontSize: '28px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.03em',
  color: colors.gray900,
  minWidth: 0,
  '@media': {
    [media.phone]: {
      fontSize: fontStyles.headingLg.fontSize,
      overflowWrap: 'anywhere',
    },
  },
})

export const headerActions = style({
  marginLeft: 'auto',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  flexShrink: 0,
  '@media': {
    [media.phone]: {
      flexWrap: 'wrap',
      justifyContent: 'flex-end',
    },
  },
})

export const parentViewButton = style({
  flexShrink: 0,
  height: '36px',
  padding: '8px 12px',
  borderRadius: '6px',
  border: 'none',
  background: colors.primary100,
  color: colors.primary500,
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  ':hover': {
    background: colors.primary200,
  },
  selectors: {
    '&:active:not(:disabled)': {
      background: colors.primary300,
    },
  },
  ':disabled': {
    cursor: 'default',
    color: colors.gray500,
  },
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
})

export const columns = style({
  display: 'flex',
  gap: '24px',
  alignItems: 'flex-start',
  '@media': {
    [media.phone]: {
      flexDirection: 'column',
    },
  },
})

export const leftCol = style({
  width: '448px',
  flexShrink: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  '@media': {
    [media.phone]: {
      width: '100%',
    },
  },
})

export const profileCard = style({
  background: colors.white,
  border: `1px solid ${colors.gray50}`,
  borderRadius: '20px',
  padding: '27px',
  minHeight: '316px',
  '@media': {
    [media.phone]: {
      padding: '20px 16px',
      minHeight: 0,
    },
  },
})

export const profileTop = style({
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  marginBottom: '32px',
})

export const avatar = style({
  width: '48px',
  height: '48px',
  borderRadius: '50%',
  background: `linear-gradient(135deg, ${colors.primary300} 0%, ${colors.primary500} 100%)`,
  flexShrink: 0,
})

export const profileName = style([
  {
    fontSize: '24px',
    fontWeight: 600,
    lineHeight: 1.4,
    letterSpacing: '-0.03em',
    color: colors.gray900,
    minWidth: 0,
    flex: 1,
  },
  truncateRules,
])

export const profileEditButton = style({
  marginLeft: 'auto',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  height: '32px',
  padding: '0 12px',
  borderRadius: '999px',
  border: `1px solid ${colors.gray100}`,
  background: colors.white,
  color: colors.gray700,
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.02em',
  cursor: 'pointer',
  transition: 'background 0.15s ease, border-color 0.15s ease, color 0.15s ease',
  ':hover': {
    background: colors.gray50,
    borderColor: colors.gray200,
    color: colors.gray900,
  },
  '@media': {
    [media.phone]: {
      height: '44px',
      minHeight: '44px',
    },
  },
})

export const infoGrid = style({
  display: 'grid',
  gridTemplateColumns: '110px 1fr',
  columnGap: '48px',
  rowGap: '12px',
  alignItems: 'center',
})

export const infoLabelCell = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.03em',
  color: colors.gray500,
})

export const infoValueCell = style([
  {
    fontSize: '14px',
    fontWeight: 500,
    lineHeight: 1.4,
    letterSpacing: '-0.03em',
    color: colors.gray900,
    minWidth: 0,
  },
  truncateRules,
])

export const infoPhoneValueCell = style([infoValueCell, phoneTextRules])

export const infoParentPhonesValueCell = style([
  infoValueCell,
  {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    whiteSpace: 'normal',
    overflow: 'visible',
    textOverflow: 'clip',
    fontVariantNumeric: 'tabular-nums',
  },
])

export const parentPhoneLine = style({
  display: 'block',
  lineHeight: 1.4,
})

export const statsRow = style({
  display: 'flex',
  gap: '8px',
  '@media': {
    [media.phone]: {
      flexWrap: 'wrap',
    },
  },
})

export const statMini = style({
  width: '144px',
  '@media': {
    [media.phone]: {
      flex: '1 1 calc(33.33% - 8px)',
      width: 'auto',
      minWidth: 0,
      boxSizing: 'border-box',
    },
  },
  background: colors.gray50,
  borderRadius: '12px',
  padding: '16px',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
})

export const statMiniLabel = style({
  fontSize: '12px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.03em',
  color: colors.gray500,
})

export const statMiniValue = style({
  fontSize: '24px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.03em',
  color: colors.gray700,
  display: 'inline-flex',
  alignItems: 'baseline',
})

export const statMiniValueMax = style({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.03em',
  color: colors.gray500,
  marginLeft: '2px',
})

export const statTrendRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  marginTop: '4px',
})

export const statTrendMuted = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.03em',
  color: colors.primary400,
})

export const statTrendDown = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.03em',
  color: colors.error500,
})

export const incompleteCard = style({
  background: colors.white,
  border: `1px solid ${colors.gray50}`,
  borderRadius: '16px',
  padding: '24px',
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
})

export const incompleteHeader = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
})

export const incompleteTitle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  margin: 0,
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray900,
})

export const incompleteActions = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  flexShrink: 0,
})

export const bulkModeButton = style({
  border: 'none',
  background: 'none',
  padding: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.titleSm.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray500,
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  selectors: {
    '&:hover:not(:disabled)': {
      color: colors.gray700,
    },
    '&:disabled': {
      color: colors.gray300,
      cursor: 'not-allowed',
    },
  },
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      minHeight: '44px',
    },
  },
})

export const bulkHint = style({
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.primary500,
  whiteSpace: 'nowrap',
})

export const bulkConfirmButton = style({
  border: 'none',
  background: 'none',
  padding: 0,
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.titleSm.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.primary500,
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  selectors: {
    '&:hover:not(:disabled)': {
      color: colors.primary600,
    },
    '&:disabled': {
      color: colors.gray300,
      cursor: 'not-allowed',
    },
  },
  '@media': {
    [media.phone]: {
      display: 'inline-flex',
      alignItems: 'center',
      minHeight: '44px',
    },
  },
})

export const incompleteCount = style({
  color: colors.primary500,
})

export const incompleteList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
})

export const incompleteRow = style({
  background: colors.gray50,
  borderRadius: '8px',
  padding: '10px 12px',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
})

export const incompleteRowSelected = style({
  background: colors.primary50,
})

export const incompleteCheck = style({
  width: '18px',
  height: '18px',
  margin: 0,
  flexShrink: 0,
  accentColor: colors.primary500,
  cursor: 'pointer',
})

export const incompleteOpen = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  flex: 1,
  minWidth: 0,
  border: 'none',
  background: 'transparent',
  padding: 0,
  cursor: 'pointer',
  textAlign: 'left',
  ':disabled': {
    cursor: 'default',
  },
  '@media': {
    [media.phone]: {
      minHeight: '44px',
    },
  },
})

export const incompleteDate = style({
  flexShrink: 0,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray500,
  whiteSpace: 'nowrap',
})

export const incompleteName = style({
  flex: 1,
  minWidth: 0,
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: colors.gray900,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

export const incompleteEnter = style({
  flexShrink: 1,
  minWidth: 0,
  maxWidth: '40%',
  display: 'inline-block',
  height: '24px',
  padding: '0 8px',
  borderRadius: '4px',
  background: colors.primary100,
  color: colors.primary500,
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '24px',
  letterSpacing: '-0.01em',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  verticalAlign: 'middle',
})

export const rightCol = style({
  flex: 1,
  minWidth: 0,
  maxWidth: '636px',
  '@media': {
    [media.phone]: {
      width: '100%',
      maxWidth: '100%',
    },
  },
})

export const panelCard = style({
  background: colors.white,
  border: `1px solid ${colors.gray50}`,
  borderRadius: '20px',
  overflow: 'visible',
  minHeight: '731px',
  display: 'flex',
  flexDirection: 'column',
  '@media': {
    [media.phone]: {
      minHeight: 0,
    },
  },
})

export const tabRow = style({
  display: 'flex',
  alignItems: 'flex-end',
  boxSizing: 'border-box',
  height: '49px',
  gap: '28px',
  padding: '16px 24px 0',
  borderBottom: `1px solid ${colors.gray100}`,
  '@media': {
    [media.phone]: {
      height: 'auto',
      gap: '16px',
      padding: '16px 16px 0',
      overflowX: 'auto',
      WebkitOverflowScrolling: 'touch',
      scrollbarWidth: 'none',
      selectors: {
        '&::-webkit-scrollbar': { display: 'none' },
      },
    },
  },
})

export const tabBtn = style({
  display: 'inline-flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  boxSizing: 'border-box',
  height: '32px',
  flexShrink: 0,
  padding: 0,
  border: 'none',
  background: 'none',
  cursor: 'pointer',
  fontFamily: 'Pretendard, sans-serif',
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '140%',
  letterSpacing: '-0.01em',
  color: colors.gray500,
  whiteSpace: 'nowrap',
  transition: 'color 200ms ease',
  selectors: {
    '&::after': {
      content: '""',
      display: 'block',
      height: '2px',
      width: '100%',
      backgroundColor: 'transparent',
    },
  },
  '@media': {
    [media.phone]: {
      height: 'auto',
      minHeight: '44px',
      justifyContent: 'flex-end',
    },
  },
})

export const tabBtnActive = style({
  color: colors.primary500,
  fontWeight: 700,
  selectors: {
    '&::after': {
      backgroundColor: 'transparent',
    },
  },
})

export const panelBody = style({
  padding: '20px 24px 24px',
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
})

export const periodRow = style({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '8px',
  marginBottom: '20px',
})

export const periodChip = style({
  boxSizing: 'border-box',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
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
  transition: 'background-color 180ms ease, border-color 180ms ease, color 180ms ease',
  '@media': {
    [media.phone]: {
      minHeight: '44px',
      height: 'auto',
    },
  },
})

export const periodChipActive = style({
  backgroundColor: colors.primary100,
  border: `1.5px solid ${colors.primary500}`,
  color: colors.primary500,
})

export const chartWrap = style({
  position: 'relative',
  width: '100%',
  minHeight: '360px',
  marginBottom: '16px',
  overflow: 'visible',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
})

export const chartAxisHint = style({
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: 500,
  color: colors.gray500,
  letterSpacing: '-0.02em',
  margin: '0 0 4px',
})

export const chartMotion = style({
  animation: `${chartEnter} 0.42s ease-out both`,
})

export const chartSvgArea = style({
  flex: 1,
  minHeight: '260px',
  width: '100%',
})

export const chartTooltip = style({
  position: 'absolute',
  zIndex: 10,
  pointerEvents: 'none',
  minWidth: '180px',
  maxWidth: '260px',
  padding: '10px 12px',
  borderRadius: '10px',
  backgroundColor: colors.white,
  border: `1px solid ${colors.gray100}`,
  boxShadow: '0 4px 16px rgba(54, 55, 68, 0.12)',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.45,
  letterSpacing: '-0.03em',
  color: colors.gray700,
})

export const chartTooltipTitle = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: 600,
  color: colors.gray900,
  marginBottom: '6px',
})

export const chartTooltipRow = style({
  display: 'flex',
  justifyContent: 'space-between',
  gap: '12px',
  marginTop: '2px',
})

export const chartTooltipMuted = style({
  color: colors.gray500,
  flexShrink: 0,
})

export const chartLegend = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '12px 16px',
  marginTop: '8px',
  marginBottom: '4px',
})

export const chartLegendItem = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  fontSize: '12px',
  fontWeight: 500,
  color: colors.gray600,
  letterSpacing: '-0.03em',
})

export const chartLegendSwatch = style({
  width: '10px',
  height: '10px',
  borderRadius: '50%',
  flexShrink: 0,
})

export const aiBox = style({
  background: colors.primary50,
  borderRadius: '12px',
  padding: '20px 24px',
  display: 'flex',
  flexDirection: 'column',
  gap: '7px',
  marginTop: 'auto',
})

export const aiTitleRow = style({
  display: 'flex',
  alignItems: 'flex-end',
  gap: '4px',
})

export const aiTitle = style({
  fontSize: '16px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.03em',
  color: colors.primary500,
})

export const aiBody = style({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.55,
  letterSpacing: '-0.03em',
  color: colors.gray700,
  whiteSpace: 'pre-wrap',
  margin: 0,
})

export const aiSections = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  marginTop: '4px',
})

export const aiSection = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
})

export const aiSectionTitle = style({
  display: 'inline-flex',
  alignItems: 'center',
  alignSelf: 'flex-start',
  fontSize: '12px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.03em',
  color: colors.primary500,
  background: colors.white,
  border: `1px solid ${colors.primary100}`,
  borderRadius: '999px',
  padding: '4px 10px',
})

export const aiSectionBody = style({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.55,
  letterSpacing: '-0.03em',
  color: colors.gray700,
  margin: 0,
  whiteSpace: 'pre-wrap',
})

export const aiList = style({
  margin: 0,
  paddingLeft: '18px',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  listStyle: 'disc',
})

export const aiListItem = style({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1.55,
  letterSpacing: '-0.03em',
  color: colors.gray700,
})

export const aiToolbar = style({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '8px',
  marginTop: '4px',
})

export const aiRefreshBtn = style({
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  fontSize: '12px',
  fontWeight: 600,
  color: colors.primary400,
  textDecoration: 'underline',
})

export const listTable = style({
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: '14px',
})

export const th = style({
  textAlign: 'left',
  padding: '10px 8px',
  color: colors.gray500,
  fontWeight: 600,
  borderBottom: `1px solid ${colors.gray50}`,
})

export const td = style({
  padding: '12px 8px',
  color: colors.gray700,
  fontWeight: 500,
  borderBottom: `1px solid ${colors.gray50}`,
})

export const lessonHistoryTable = style({
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: '14px',
  tableLayout: 'fixed',
  '@media': {
    [media.phone]: {
      tableLayout: 'auto',
    },
  },
})

export const lessonColDate = style({
  width: '128px',
  '@media': {
    [media.phone]: {
      width: 'auto',
    },
  },
})

export const lessonColClass = style({
  width: '30%',
})

export const lessonColAttendance = style({
  width: '112px',
  '@media': {
    [media.phone]: {
      width: 'auto',
    },
  },
})

export const emptyState = style({
  padding: '48px 16px',
  textAlign: 'center',
  color: colors.gray500,
  fontSize: '14px',
  fontWeight: 500,
})

export const infoIconBtn = style({
  display: 'inline-flex',
  border: 'none',
  background: 'transparent',
  padding: 0,
  marginLeft: '4px',
  cursor: 'default',
  verticalAlign: 'middle',
})

export const memoCard = style({
  background: colors.white,
  border: `1px solid ${colors.gray50}`,
  borderRadius: '20px',
  padding: '20px 24px',
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
})

export const memoTitle = style({
  fontSize: '16px',
  fontWeight: 700,
  color: colors.gray900,
  letterSpacing: '-0.03em',
})

export const memoHint = style({
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray500,
})

export const memoTextarea = style({
  width: '100%',
  minHeight: '120px',
  resize: 'vertical',
  border: `1px solid ${colors.gray100}`,
  borderRadius: '12px',
  padding: '12px 14px',
  fontSize: '14px',
  lineHeight: 1.5,
  color: colors.gray900,
  outline: 'none',
  fontFamily: 'inherit',
  ':focus': {
    borderColor: colors.primary300,
  },
  '@media': {
    [media.phone]: {
      fontSize: '16px',
      scrollMarginTop: '16px',
      scrollMarginBottom: '35vh',
    },
  },
})

export const alimTableWrap = style({
  width: '100%',
  overflowX: 'auto',
})

export const alimRow = style({
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      backgroundColor: colors.gray50,
    },
    '&:active': {
      backgroundColor: colors.gray50,
    },
  },
})

export const alimRowOpen = style({
  backgroundColor: colors.primary50,
  selectors: {
    '&:hover': {
      backgroundColor: colors.primary50,
    },
  },
})

export const alimDateCell = style({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  whiteSpace: 'nowrap',
})

export const alimChevron = style({
  flexShrink: 0,
  color: colors.gray500,
  display: 'inline-flex',
  transform: 'rotate(-90deg)',
  transition: 'transform 0.2s',
})

export const alimChevronOpen = style({
  transform: 'rotate(0deg)',
})

export const alimBadgeOk = style({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '2px 8px',
  borderRadius: '6px',
  backgroundColor: colors.success50,
  color: colors.success500,
  fontSize: '14px',
  fontWeight: 600,
  whiteSpace: 'nowrap',
})

export const alimBadgeFail = style({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '2px 8px',
  borderRadius: '6px',
  backgroundColor: colors.error50,
  color: colors.error500,
  fontSize: '14px',
  fontWeight: 600,
  whiteSpace: 'nowrap',
})

export const alimBadgeManual = style({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '2px 8px',
  borderRadius: '6px',
  backgroundColor: colors.warning50,
  color: colors.warning500,
  fontSize: '14px',
  fontWeight: 600,
  whiteSpace: 'nowrap',
})

export const alimBadgePending = style({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '2px 8px',
  borderRadius: '6px',
  backgroundColor: colors.gray50,
  color: colors.gray500,
  fontSize: '14px',
  fontWeight: 600,
  whiteSpace: 'nowrap',
})

export const alimTypeLesson = style({
  display: 'inline-flex',
  padding: '2px 8px',
  borderRadius: '6px',
  border: `1px solid ${colors.primary100}`,
  backgroundColor: colors.primary50,
  color: colors.primary500,
  fontSize: '14px',
  fontWeight: 600,
  whiteSpace: 'nowrap',
})

export const alimTypeAttendance = style({
  display: 'inline-flex',
  padding: '2px 8px',
  borderRadius: '6px',
  border: `1px solid ${colors.gray100}`,
  backgroundColor: colors.gray50,
  color: colors.gray700,
  fontSize: '14px',
  fontWeight: 600,
  whiteSpace: 'nowrap',
})

export const alimTypeBroadcast = style({
  display: 'inline-flex',
  padding: '2px 8px',
  borderRadius: '6px',
  border: `1px solid ${colors.warning200}`,
  backgroundColor: colors.warning50,
  color: colors.gray700,
  fontSize: '14px',
  fontWeight: 600,
  whiteSpace: 'nowrap',
})

export const alimDetailRow = style({
  backgroundColor: colors.background,
})

export const alimDetailInner = style({
  padding: '16px',
})

export const alimDetailCard = style({
  backgroundColor: colors.white,
  border: `1px solid ${colors.gray100}`,
  borderRadius: '12px',
  padding: '16px',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
})

export const alimChannelRow = style({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '8px',
})

export const alimPillOk = style({
  fontSize: '12px',
  fontWeight: 600,
  padding: '2px 8px',
  borderRadius: '4px',
  color: colors.success500,
  backgroundColor: colors.success50,
})

export const alimPillFail = style({
  fontSize: '12px',
  fontWeight: 600,
  padding: '2px 8px',
  borderRadius: '4px',
  color: colors.error500,
  backgroundColor: colors.error50,
})

export const alimPillManual = style({
  fontSize: '12px',
  fontWeight: 600,
  padding: '2px 8px',
  borderRadius: '4px',
  color: colors.warning500,
  backgroundColor: colors.warning50,
})

export const alimPillPending = style({
  fontSize: '12px',
  fontWeight: 600,
  padding: '2px 8px',
  borderRadius: '4px',
  color: colors.gray500,
  backgroundColor: colors.gray50,
})

export const alimPhoneLine = style({
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.gray500,
})

export const alimMsgBlock = style({
  marginTop: '4px',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  color: colors.gray700,
  whiteSpace: 'pre-wrap',
  lineHeight: '140%',
  letterSpacing: '-0.03em',
})

export const alimError = style({
  fontSize: fontStyles.labelSm.fontSize,
  fontWeight: fontStyles.labelSm.fontWeight,
  lineHeight: '140%',
  letterSpacing: '-0.03em',
  color: colors.error500,
})

export const alimParentLink = style({
  alignSelf: 'flex-start',
  marginTop: '4px',
  border: `1px solid ${colors.gray100}`,
  borderRadius: '10px',
  padding: '8px 12px',
  backgroundColor: colors.white,
  color: colors.gray700,
  fontSize: '14px',
  fontWeight: 600,
  fontFamily: 'inherit',
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      borderColor: colors.primary200,
      color: colors.primary600,
      backgroundColor: colors.gray50,
    },
  },
})
