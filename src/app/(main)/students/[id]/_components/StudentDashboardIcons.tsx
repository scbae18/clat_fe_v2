'use client'

import { colors } from '@/styles/tokens/colors'

export function SparkleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M10 2l1.2 4.2L15 7l-3.8 1.8L10 13l-1.2-4.2L5 7l3.8-1.8L10 2z"
        fill={colors.primary400}
        opacity={0.95}
      />
    </svg>
  )
}
