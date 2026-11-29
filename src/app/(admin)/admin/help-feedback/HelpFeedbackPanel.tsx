'use client'

import { useQuery } from '@tanstack/react-query'
import { admin, adminErrorMessage } from '@/services/admin'
import { formatMdHm } from '../_lib/format'
import * as styles from '../admin.css'
import * as local from '../help-notices/help-notices.css'

export default function HelpFeedbackPanel() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['admin', 'help-feedback'],
    queryFn: () => admin.listHelpFeedback(),
    refetchOnWindowFocus: false,
  })

  if (isLoading) return <p className={styles.loading}>의견을 불러오는 중…</p>
  if (isError) return <p className={styles.loading}>{adminErrorMessage(error)}</p>
  if (!data || data.length === 0) return <p className={styles.loading}>아직 도착한 의견이 없어요.</p>

  return (
    <div className={styles.card}>
      {data.map((item) => (
        <article key={item.id} className={local.item}>
          <div className={local.itemCopy}>
            <p className={styles.cardTitle}>{item.user.name}</p>
            <p className={styles.muted}>
              {item.user.email} · {formatMdHm(item.created_at)}
            </p>
            <p className={local.feedbackBody}>{item.body}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
