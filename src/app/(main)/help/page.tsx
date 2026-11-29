'use client'

import { Suspense } from 'react'
import HelpCenter from './_components/HelpCenter'

export default function HelpPage() {
  return (
    <Suspense fallback={null}>
      <HelpCenter />
    </Suspense>
  )
}
