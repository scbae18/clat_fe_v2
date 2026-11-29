'use client'

import { useState, type FormEvent } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import Button from '@/components/common/Button/Button'
import Input from '@/components/common/Input/Input'
import Textarea from '@/components/common/Textarea'
import { admin, adminErrorMessage } from '@/services/admin'
import useToast from '@/hooks/useToast'
import { formatYmd } from '../_lib/format'
import type { HelpNotice } from '@/services/helpCenter'
import * as styles from '../admin.css'
import * as local from './help-notices.css'

const EMPTY = { title: '', body: '', pinned: false, is_active: true }

export default function HelpNoticePanel() {
  const queryClient = useQueryClient()
  const { success, error } = useToast()
  const [form, setForm] = useState(EMPTY)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)

  const { data, isLoading, isError, error: loadError } = useQuery({
    queryKey: ['admin', 'help-notices'],
    queryFn: () => admin.listHelpNotices(),
    refetchOnWindowFocus: false,
  })

  const reset = () => {
    setForm(EMPTY)
    setEditingId(null)
  }

  const fill = (notice: HelpNotice) => {
    setEditingId(notice.id)
    setForm({
      title: notice.title,
      body: notice.body,
      pinned: notice.pinned,
      is_active: notice.is_active,
    })
  }

  const save = async (event: FormEvent) => {
    event.preventDefault()
    const title = form.title.trim()
    if (!title) {
      error('공지 제목을 입력해 주세요.')
      return
    }
    setSaving(true)
    try {
      const payload = {
        title,
        body: form.body.trim(),
        pinned: form.pinned,
        is_active: form.is_active,
      }
      if (editingId) await admin.updateHelpNotice(editingId, payload)
      else await admin.createHelpNotice(payload)
      success(editingId ? '공지를 수정했어요.' : '공지를 등록했어요.')
      reset()
      await queryClient.invalidateQueries({ queryKey: ['admin', 'help-notices'] })
    } catch (err) {
      error(adminErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  const remove = async (notice: HelpNotice) => {
    if (!window.confirm(`「${notice.title}」 공지를 삭제할까요?`)) return
    try {
      await admin.deleteHelpNotice(notice.id)
      if (editingId === notice.id) reset()
      success('공지를 삭제했어요.')
      await queryClient.invalidateQueries({ queryKey: ['admin', 'help-notices'] })
    } catch (err) {
      error(adminErrorMessage(err))
    }
  }

  return (
    <div className={styles.stack}>
      <form className={styles.card} onSubmit={save}>
        <div className={local.formBody}>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>제목</span>
            <Input
              value={form.title}
              maxLength={80}
              onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
            />
          </label>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>본문</span>
            <Textarea
              value={form.body}
              maxLength={2000}
              rows={5}
              onChange={(event) => setForm((prev) => ({ ...prev, body: event.target.value }))}
            />
          </label>
          <label className={local.check}>
            <input
              type="checkbox"
              checked={form.pinned}
              onChange={(event) => setForm((prev) => ({ ...prev, pinned: event.target.checked }))}
            />
            목록 위에 고정
          </label>
          <label className={local.check}>
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(event) => setForm((prev) => ({ ...prev, is_active: event.target.checked }))}
            />
            선생님 화면에 보이기
          </label>
          <div className={local.actions}>
            {editingId ? (
              <Button type="button" variant="ghost" size="md" onClick={reset}>
                새로 작성
              </Button>
            ) : null}
            <Button type="submit" variant="primary" size="md" disabled={saving}>
              {editingId ? '수정' : '등록'}
            </Button>
          </div>
        </div>
      </form>

      {isLoading ? <p className={styles.loading}>공지를 불러오는 중…</p> : null}
      {isError ? <p className={styles.loading}>{adminErrorMessage(loadError)}</p> : null}
      {data && data.length === 0 ? <p className={styles.loading}>아직 등록한 공지가 없어요.</p> : null}
      {data && data.length > 0 ? (
        <div className={styles.card}>
          {data.map((notice) => (
            <div key={notice.id} className={local.item}>
              <div className={local.itemCopy}>
                <p className={styles.cardTitle}>{notice.title}</p>
                <p className={styles.muted}>
                  {formatYmd(notice.created_at)}
                  {notice.pinned ? ' · 고정' : ''}
                  {notice.is_active ? '' : ' · 숨김'}
                </p>
              </div>
              <div className={local.actions}>
                <Button type="button" variant="outlined" size="sm" onClick={() => fill(notice)}>
                  수정
                </Button>
                <Button type="button" variant="ghost" size="sm" onClick={() => void remove(notice)}>
                  삭제
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}
