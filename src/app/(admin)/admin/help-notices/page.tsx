'use client'

import { AdminHeader } from '../_components/AdminUi'
import HelpNoticePanel from './HelpNoticePanel'
import * as styles from '../admin.css'

export default function Page() {
  return (
    <div className={styles.stack}>
      <AdminHeader
        title="도움말 공지"
        subtitle="도움말 화면에 올라가는 공지입니다. 카카오 안내 알림톡과는 따로입니다."
      />
      <HelpNoticePanel />
    </div>
  )
}
