'use client'

import { AdminHeader } from '../_components/AdminUi'
import HelpFeedbackPanel from './HelpFeedbackPanel'
import * as styles from '../admin.css'

export default function Page() {
  return (
    <div className={styles.stack}>
      <AdminHeader title="의견" subtitle="선생님이 도움말에서 보낸 의견입니다. 답장이나 읽음 표시는 없습니다." />
      <HelpFeedbackPanel />
    </div>
  )
}
