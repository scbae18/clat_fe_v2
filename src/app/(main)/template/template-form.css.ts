import { style } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { media } from '@/styles/tokens/breakpoints'

export const editorPageStyle = style({
  width: '100%',
  maxWidth: '1200px',
  '@media': {
    [media.phone]: {
      wordBreak: 'keep-all',
      overflowWrap: 'break-word',
    },
  },
})

export const pageStyle = style({
  display: 'flex',
  gap: '24px',
  '@media': {
    [media.phone]: {
      flexDirection: 'column',
    },
  },
})

export const leftSectionStyle = style({
  flex: 5,
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  minWidth: 0,
  '@media': {
    [media.phone]: {
      flex: 'none',
      width: '100%',
    },
  },
})

export const previewCardStyle = style({
  backgroundColor: colors.white,
  border: `1px solid ${colors.gray75}`,
  borderRadius: '16px',
  padding: '28px',
  minWidth: 0,
})

export const rightSectionStyle = style({
  flex: 7,
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  minWidth: 0,
  '@media': {
    [media.phone]: {
      flex: 'none',
      width: '100%',
    },
  },
})

export const sectionBoxStyle = style({
  backgroundColor: colors.gray50,
  borderRadius: '16px',
  padding: '28px',
  minWidth: 0,
  '@media': {
    [media.phone]: {
      padding: '20px',
    },
  },
})

export const leftStackStyle = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '32px',
  minWidth: 0,
})

export const stackDividerStyle = style({
  height: '1px',
  backgroundColor: colors.gray100,
  border: 'none',
  margin: 0,
})

export const formHeaderStyle = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  // 본문 padding 48px 기준, 사이드바 접기 버튼(top 48px, 32px) 세로 중앙과 맞춘다.
  marginTop: '-3.5px',
  // 아래 둥근 칸 상단을 사이드바 홈 버튼 상단(136px)에 맞춘다.
  marginBottom: '52.3px',
  gap: '12px',
  '@media': {
    [media.phone]: {
      flexWrap: 'wrap',
      marginTop: 0,
      marginBottom: '20px',
    },
  },
})

export const formHeaderLeftStyle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
})

export const saveButtonStyle = style({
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

export const formBackButtonStyle = style({
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  color: colors.gray500,
  display: 'flex',
  alignItems: 'center',
  '@media': {
    [media.phone]: {
      width: '44px',
      height: '44px',
      justifyContent: 'center',
    },
  },
  borderRadius: '8px',
  selectors: {
    '&:hover': {
      color: colors.gray700,
      backgroundColor: colors.gray50,
    },
  },
})