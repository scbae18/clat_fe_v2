'use client'

import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import ChevronLeft from '@/assets/icons/icon-chevron-left.svg'
import { updateNotices } from '@/services/updateNotices'
import { UpdateArchive } from '../_components/HelpCenter'
import * as styles from '../help.css'
import { MobileUpdateArchive } from '../_components/MobileHelp/MobileHelp'
import { useIsPhone } from '@/hooks/useIsPhone'

export default function HelpUpdatesPage() {
  const updatesQuery = useQuery({
    queryKey: ['update-notices'],
    queryFn: () => updateNotices.list(),
    refetchOnWindowFocus: false,
  })

  const isPhone = useIsPhone()
  if (isPhone == null) return null
  if (isPhone) return <MobileUpdateArchive query={updatesQuery} />

  return (
    <div className={styles.page}>
      <Link href="/help?tab=updates" className={styles.backLink}>
        <ChevronLeft width={16} height={16} />
        도움말 · 소식
      </Link>
      <h1 className={styles.title}>업데이트 소식</h1>
      {updatesQuery.isLoading ? (
        <p className={styles.empty}>업데이트 소식을 불러오는 중…</p>
      ) : updatesQuery.isError ? (
        <p className={styles.empty}>업데이트 소식을 불러오지 못했어요.</p>
      ) : (
        <UpdateArchive notices={updatesQuery.data ?? []} />
      )}
    </div>
  )
}
