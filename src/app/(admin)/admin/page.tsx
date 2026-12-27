'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import { Users, TrendingUp, FileText, Activity, Trophy, UserPlus } from 'lucide-react'
import { admin, adminErrorMessage } from '@/services/admin'
import type { AdminUserListItem } from '@/types/admin'
import Input from '@/components/common/Input/Input'
import { useToastStore } from '@/stores/toastStore'
import { AdminHeader, PctBarSm, StatCard } from './_components/AdminUi'
import { TrendChart } from './_components/AdminCharts'
import { formatLong, formatMdE, fromNow } from './_lib/format'
import { colors } from '@/styles/tokens/colors'
import * as styles from './admin.css'

const RANK_TONE = ['gold', 'silver', 'bronze', 'rest', 'rest'] as const

async function searchTeachers(q: string): Promise<AdminUserListItem[]> {
  const [pending, active, inactive, withdrawal, rejected] = await Promise.all([
    admin.listUsers({ page: 1, limit: 50, tab: 'pending', q }),
    admin.listUsers({ page: 1, limit: 50, tab: 'active', q }),
    admin.listUsers({ page: 1, limit: 50, tab: 'inactive', q }),
    admin.listUsers({ page: 1, limit: 100, withdrawal: true, q }),
    admin.listUsers({ page: 1, limit: 100, approvalStatus: 'REJECTED', q }),
  ])
  const found = new Map<number, AdminUserListItem>()
  for (const list of [pending, active, inactive, withdrawal, rejected]) {
    for (const item of list.items) found.set(item.id, item)
  }
  return [...found.values()]
}

export default function AdminDashboardPage() {
  const router = useRouter()
  const addToast = useToastStore((s) => s.addToast)
  const [draft, setDraft] = useState('')
  const [searching, setSearching] = useState(false)
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['admin', 'dashboard'],
    queryFn: () => admin.getDashboard(),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  })
  const reviewQuery = useQuery({
    queryKey: ['admin', 'billing', 'review'],
    queryFn: () => admin.billingReview(),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  })

  async function onSearch(event: FormEvent) {
    event.preventDefault()
    const q = draft.trim()
    if (!q || searching) return
    setSearching(true)
    try {
      const items = await searchTeachers(q)
      if (items.length === 1) {
        router.push(`/admin/users/${items[0].id}`)
        return
      }
      if (items.length === 0) {
        addToast({ variant: 'error', message: '일치하는 선생님이 없습니다.' })
        return
      }
      router.push(`/admin/users?q=${encodeURIComponent(q)}&scope=all`)
    } catch (err) {
      addToast({ variant: 'error', message: adminErrorMessage(err) })
    } finally {
      setSearching(false)
    }
  }

  if (isLoading) return <p className={styles.loading}>집계를 불러오는 중…</p>
  if (isError || !data) return <p className={styles.loading}>{adminErrorMessage(error)}</p>

  const k = data.kpis
  const totalUsers = k.total_users
  const maxTeacher = data.top_teachers[0]?.lesson_count ?? 1
  const reviewCount = reviewQuery.data?.items.length
  const inbox = [
    {
      href: '/admin/users?withdrawal=1',
      label: '탈퇴 요청',
      value: data.today.withdrawal_requests,
      hint: '삭제일은 목록에 있습니다',
    },
    {
      href: '/admin/alimtalk?status=FAIL',
      label: '최근 발송 실패',
      value: data.today.recent_send_failures,
      hint: '최근 7일',
    },
    {
      href: '/admin/billing#review',
      label: '결제 확인',
      value: reviewCount ?? 0,
      hint: reviewQuery.isError ? '요금 확인을 불러오지 못했습니다' : '결제 대기·환불 실패',
    },
  ]

  return (
    <div className={styles.stack}>
      <AdminHeader title="대시보드" subtitle={`${formatLong(data.generated_at)} · 집계는 1–3분 전일 수 있습니다`} />

      <div className={styles.kpiGrid3}>
        {inbox.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={item.value > 0 ? styles.statCardAccent.error : styles.statCard}
          >
            <p className={styles.statLabel}>{item.label}</p>
            <p className={item.value > 0 ? styles.statValueError : styles.statValue}>{item.value}</p>
            <p className={styles.statHint}>{item.hint}</p>
          </Link>
        ))}
      </div>

      <form className={styles.headerRow} onSubmit={(event) => void onSearch(event)}>
        <Input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="이름, 이메일, 전화번호"
        />
        <button type="submit" className={styles.ghostBtn} disabled={searching || draft.trim().length === 0}>
          {searching ? '찾는 중…' : '선생님 검색'}
        </button>
      </form>

      <div className={styles.kpiGrid5}>
        <StatCard
          label="오늘 가입"
          value={k.today_signups}
          sub={`이번 주 ${data.wow.this_week_signups}명`}
          icon={UserPlus}
          iconTone="primary50"
        />
        <StatCard
          label="7일 활성 선생님"
          value={k.active_users_7d}
          sub={`전체 ${totalUsers}명 중 ${totalUsers > 0 ? Math.round((k.active_users_7d / totalUsers) * 100) : 0}%`}
          icon={TrendingUp}
          iconTone="success"
        />
        <StatCard
          label="이번 달 발송량"
          value={data.month.message_count}
          sub="수업·출결·공지"
          icon={FileText}
          iconTone="primary50"
        />
        <StatCard
          label="이번 주 수업"
          value={data.wow.this_week_lessons}
          sub={`지난주 ${data.wow.last_week_lessons}건`}
          icon={Activity}
          iconTone="primary50"
          wow={data.wow.lessons}
        />
        <StatCard
          label="오늘 수업 기록"
          value={k.today_lessons}
          sub="저장 완료"
          icon={FileText}
          iconTone="warning"
        />
      </div>

      <h2 className={styles.sectionTitle}>최근 30일</h2>
      <div className={styles.kpiGrid}>
        <StatCard
          label="가입 선생님"
          value={k.total_users}
          sub={k.withdrawal_users > 0 ? `탈퇴 요청 ${k.withdrawal_users}명` : '탈퇴 요청 없음'}
          icon={Users}
          iconTone="primary50"
        />
        <StatCard
          label="활성 반"
          value={k.active_classes}
          sub={`종료 ${k.ended_classes}개 포함 총 ${k.total_classes}개`}
          icon={Users}
          iconTone="primary100"
        />
        <StatCard
          label="등록 학생 수"
          value={k.total_students}
          sub={`반당 평균 ${k.active_classes > 0 ? Math.round(k.total_students / k.active_classes) : 0}명`}
          icon={Users}
          iconTone="primary50"
        />
        <StatCard label="전체 수업 기록" value={k.total_lessons} sub="저장 완료 기준" icon={FileText} iconTone="success" />
      </div>

      <div className={styles.grid2}>
        <div className={styles.statCard}>
          <div className={styles.statTop}>
            <h2 className={styles.sectionTitleInline}>30일 가입 추이</h2>
            <span className={styles.wow[data.wow.signups.pct > 0 ? 'up' : data.wow.signups.pct < 0 ? 'down' : 'flat']}>
              이번 주 {data.wow.signups.label}
            </span>
          </div>
          <p className={styles.statHint}>
            이번 주 {data.wow.this_week_signups}명 · 지난 주 {data.wow.last_week_signups}명
          </p>
          <TrendChart data={data.signup_daily} color={colors.primary500} label="가입" />
        </div>
        <div className={styles.statCard}>
          <div className={styles.statTop}>
            <h2 className={styles.sectionTitleInline}>30일 수업 기록 추이</h2>
            <span className={styles.wow[data.wow.lessons.pct > 0 ? 'up' : data.wow.lessons.pct < 0 ? 'down' : 'flat']}>
              이번 주 {data.wow.lessons.label}
            </span>
          </div>
          <p className={styles.statHint}>
            이번 주 {data.wow.this_week_lessons}건 · 지난 주 {data.wow.last_week_lessons}건
          </p>
          <TrendChart data={data.lesson_daily} color={colors.success500} label="수업 기록" />
        </div>
      </div>

      <div className={styles.grid2}>
        <div className={styles.statCard}>
          <div className={styles.funnelHead}>
            <Trophy size={16} color={colors.warning500} />
            <h2 className={styles.sectionTitleInline}>30일 최다 수업 선생님</h2>
          </div>
          {data.top_teachers.length === 0 ? (
            <p className={styles.empty}>최근 30일 수업 기록 없음</p>
          ) : (
            <div className={styles.stack}>
              {data.top_teachers.map((t, i) => (
                <div key={t.id} className={styles.rankRow}>
                  <span className={styles.rankBadge[RANK_TONE[i] ?? 'rest']}>{i + 1}</span>
                  <Link href={`/admin/users/${t.id}`} className={styles.nameLink}>
                    {t.name}
                  </Link>
                  <PctBarSm pct={Math.round((t.lesson_count / maxTeacher) * 100)} />
                  <strong>{t.lesson_count}건</strong>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className={styles.statCard}>
          <div className={styles.funnelHead}>
            <Activity size={16} color={colors.success500} />
            <h2 className={styles.sectionTitleInline}>최근 활동</h2>
          </div>
          {data.recent_feed.length === 0 ? (
            <p className={styles.empty}>수업 기록 없음</p>
          ) : (
            <div className={styles.stack}>
              {data.recent_feed.map((r) => (
                <div key={r.id} className={styles.feedRow}>
                  <div className={styles.feedDot} />
                  <div>
                    <p>
                      <Link href={`/admin/users/${r.teacher_id}`} className={styles.nameLink}>
                        {r.teacher_name}
                      </Link>
                      <span className={styles.mutedInline}> · {r.class_name}</span>
                      {r.is_adhoc ? <span className={styles.badge.yellow}>임시</span> : null}
                    </p>
                    <p className={styles.muted}>
                      {r.template_name} · 수업일 {formatMdE(r.lesson_date)} · {fromNow(r.created_at)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
