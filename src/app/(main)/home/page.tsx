'use client'

import { useMemo, useState } from 'react'
import { useIsPhone } from '@/hooks/useIsPhone'
import { useUserStore } from '@/stores/userStore'
import MobileHome from './_components/MobileHome/MobileHome'
import HomeAttention from './_components/HomeAttention/HomeAttention'
import HomeBillingModals from './_components/HomeBillingModals/HomeBillingModals'
import HomeCalendar from './_components/HomeCalendar/HomeCalendar'
import HomeTasks, { HomeQuickLinks, useHomeTasks } from './_components/HomeTasks/HomeTasks'
import HomeRail from './_components/HomeRail/HomeRail'
import HomeWeekBoard from './_components/HomeWeekBoard/HomeWeekBoard'
import HomeWeekReport from './_components/HomeWeekReport/HomeWeekReport'
import HomeCountReel from './_components/HomeCountReel/HomeCountReel'
import * as styles from './home.css'

const WEEKDAYS = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일']

function seoulToday(): { date: string; weekday: string } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul',
    month: 'numeric',
    day: 'numeric',
    weekday: 'short',
  }).formatToParts(new Date())
  const read = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? ''
  const weekdayIndex = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(read('weekday'))
  return {
    date: `${read('month')}월 ${read('day')}일`,
    weekday: WEEKDAYS[weekdayIndex] ?? '',
  }
}

export default function HomePage() {
  const isPhone = useIsPhone()
  const today = useMemo(() => seoulToday(), [])
  if (isPhone == null) return null
  return isPhone ? <MobileHome today={today} /> : <DesktopHome />
}

function DesktopHome() {
  const name = useUserStore((state) => state.user?.name?.trim() || '선생님')
  const tasks = useHomeTasks()
  const [todayEvents, setTodayEvents] = useState<number | null>(null)
  const [railClosed, setRailClosed] = useState(false)
  const today = useMemo(() => seoulToday(), [])
  const ready = tasks.status === 'ready' && todayEvents != null
  const count = tasks.items.length + (todayEvents ?? 0)

  return (
    <div className={styles.pageStyle}>
      <HomeBillingModals />
      <div className={styles.board} data-rail={railClosed ? 'closed' : 'open'}>
        <div className={styles.column}>
          <header className={styles.hero}>
            <p className={styles.heroDate}>
              {today.date} {today.weekday}
            </p>
            <h1 className={styles.heroTitle}>
              {ready && count === 0 ? (
                '오늘 할 일을 모두 마쳤어요'
              ) : (
                <>
                  안녕하세요 {name} 선생님,
                  <br />
                  오늘 할 일이{' '}
                  {ready ? (
                    <span className={styles.heroCount}>
                      <HomeCountReel value={count} />건
                    </span>
                  ) : null}
                  {ready ? ' 있어요' : ''}
                </>
              )}
            </h1>
            <HomeQuickLinks />
          </header>
          <HomeCalendar onTodayOpenCount={setTodayEvents} />
          <HomeTasks items={tasks.items} status={tasks.status} />
          <HomeAttention />
          <HomeWeekBoard />
          <HomeWeekReport />
        </div>
        <HomeRail collapsed={railClosed} onToggle={() => setRailClosed((closed) => !closed)} />
      </div>
    </div>
  )
}
