import { style, keyframes } from '@vanilla-extract/css'
import { colors } from '@/styles/tokens/colors'
import { fontStyles } from '@/styles/tokens/typography'
import { zIndex } from '@/styles/tokens/zIndex'
import { media } from '@/styles/tokens/breakpoints'

const fadeSlideIn = keyframes({
  from: { opacity: 0, transform: 'translateY(8px)' },
  to: { opacity: 1, transform: 'translateY(0)' },
})

const fadeSlideOut = keyframes({
  from: { opacity: 1, transform: 'translateY(0)' },
  to: { opacity: 0, transform: 'translateY(8px)' },
})

export const containerStyle = style({
  position: 'fixed',
  // 본문 패딩 48px + 헤더 버튼 줄 아래. 토스트 모양은 그대로 둔다.
  top: '112px',
  right: '32px',
  zIndex: zIndex.toast,
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  alignItems: 'flex-end',
  pointerEvents: 'none',
  '@media': {
    [media.phone]: {
      top: 'calc(56px + env(safe-area-inset-top, 0px) + 8px)',
      right: '16px',
      left: '16px',
      alignItems: 'stretch',
    },
  },
})

/** 수업 상세는 휴대폰에서 저장·출결 버튼이 제목 아래로 내려간다. */
export const lessonHeaderClearanceStyle = style({
  '@media': {
    [media.phone]: {
      top: 'calc(56px + env(safe-area-inset-top, 0px) + 280px)',
    },
  },
})

export const toastStyle = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '12px',
  backgroundColor: colors.gray700,
  color: colors.white,
  borderRadius: '12px',
  padding: '12px 16px',
  minWidth: '320px',
  maxWidth: '480px',
  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
  fontSize: fontStyles.bodyMd.fontSize,
  fontWeight: fontStyles.bodyMd.fontWeight,
  letterSpacing: '-0.03em',
  lineHeight: '140%',
  animation: `${fadeSlideIn} 0.25s ease-out`,
  pointerEvents: 'auto',
  whiteSpace: 'pre-wrap',
  '@media': {
    [media.phone]: {
      minWidth: 0,
      maxWidth: '100%',
      width: '100%',
    },
  },
})

export const toastClosingStyle = style({
  animation: `${fadeSlideOut} 0.25s ease-in forwards`,
})
