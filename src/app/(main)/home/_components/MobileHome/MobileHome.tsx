'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ProfileAvatarButton } from '@/components/mobile/MobileUi'
import { useUserStore } from '@/stores/userStore'
import HomeBillingModals from '../HomeBillingModals/HomeBillingModals'
import HomeCountReel from '../HomeCountReel/HomeCountReel'
import { LINKS, useHomeTasks } from '../HomeTasks/HomeTasks'
import MobileAttention from './MobileAttention'
import MobileNews from './MobileNews'
import MobileTasks from './MobileTasks'
import MobileWeekLessons from './MobileWeekLessons'
import MobileSchedule from './MobileSchedule/MobileSchedule'
import MobileWeekReport from './MobileWeekReport/MobileWeekReport'
import * as styles from './MobileHome.css'

export default function MobileHome({ today }: { today: { date: string; weekday: string } }) {
  const name = useUserStore((state) => state.user?.name?.trim() || '선생님')
  const tasks = useHomeTasks()
  const [todayEvents, setTodayEvents] = useState<number | null>(null)
  const [eventsFailed, setEventsFailed] = useState(false)
  const ready = tasks.status === 'ready' && todayEvents != null
  const failed = tasks.status === 'error' || (eventsFailed && todayEvents == null)
  const count = tasks.items.length + (todayEvents ?? 0)

  return (
    <div className={styles.page}>
      <HomeBillingModals phone />
      <img className={styles.glow} src="/mobile/home-glow.svg" alt="" aria-hidden />
      <header className={styles.hero}>
        <div className={styles.heroBar}>
          <ProfileAvatarButton />
        </div>
        <div className={styles.greeting}>
          <p className={styles.heroDate}>
            {today.date} {today.weekday}
          </p>
          <h1 className={styles.heroTitle}>
            {ready && count === 0 ? (
              '오늘 할 일을 모두 마쳤어요'
            ) : failed ? (
              `안녕하세요 ${name} 선생님`
            ) : (
              <>
                안녕하세요 {name} 선생님,
                <br />
                오늘 할 일이{' '}
                {ready ? (
                  <>
                    <span className={styles.heroCount}>
                      <HomeCountReel value={count} />건
                    </span>{' '}
                    있어요
                  </>
                ) : null}
              </>
            )}
          </h1>
        </div>
      </header>
      <div className={styles.body}>
        <nav className={styles.quick} aria-label="빠른 이동">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={styles.quickItem}>
              <span className={styles.quickTile}>
                <img src={`/mobile/quick-${link.icon}.svg`} alt="" width={31} height={31} />
              </span>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className={styles.stack}>
          <MobileTasks items={tasks.items} status={tasks.status} />
          <MobileAttention />
          <MobileSchedule onTodayOpenCount={setTodayEvents} onLoadError={setEventsFailed} />
          <MobileWeekLessons />
          <MobileWeekReport />
        </div>
        <MobileNews />
      </div>
    </div>
  )
}
