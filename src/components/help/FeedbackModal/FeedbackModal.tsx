'use client'

import { useEffect, useRef, useState } from 'react'
import Modal from '@/components/common/Modal'
import Textarea from '@/components/common/Textarea'
import Button from '@/components/common/Button'
import CloseIcon from '@/assets/icons/plan/icon-x-close.svg'
import useToast from '@/hooks/useToast'
import { isAxiosError } from '@/lib/api/http'
import { helpCenter } from '@/services/helpCenter'
import * as styles from './FeedbackModal.css'
import { useIsPhone } from '@/hooks/useIsPhone'
import { MobileActions, MobileButton, MobileSheet } from '@/components/mobile/MobileUi'
import * as kit from '@/components/mobile/MobileKit.css'

function errorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    const data = error.response?.data as { error?: { message?: string } } | undefined
    return data?.error?.message ?? '의견을 보내지 못했어요.'
  }
  return '의견을 보내지 못했어요.'
}

export default function FeedbackModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const toast = useToast()
  const isPhone = useIsPhone()
  const onCloseRef = useRef(onClose)
  const [feedback, setFeedback] = useState('')
  const [sending, setSending] = useState(false)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!isOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      onCloseRef.current()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen])

  const submit = async () => {
    const body = feedback.trim()
    if (!body || sending) return
    setSending(true)
    try {
      await helpCenter.sendFeedback(body)
      setFeedback('')
      onClose()
      toast.success('의견을 보냈어요.')
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setSending(false)
    }
  }

  if (isPhone) {
    return (
      <MobileSheet
        open={isOpen}
        onClose={onClose}
        label="의견 보내기"
        title="의견 보내기"
        subtitle="필요한 기능이나 불편한 점을 알려주세요. 답변은 카카오톡으로 드려요."
        footer={
          <MobileActions>
            <MobileButton tone="gray" onClick={onClose}>
              취소
            </MobileButton>
            <MobileButton disabled={sending || feedback.trim().length === 0} onClick={() => void submit()}>
              {sending ? '보내는 중' : '보내기'}
            </MobileButton>
          </MobileActions>
        }
      >
        <label className={kit.field}>
          <span className={kit.fieldLabel}>내용</span>
          <textarea
            className={kit.textarea}
            rows={5}
            value={feedback}
            onChange={(event) => setFeedback(event.target.value)}
            maxLength={1000}
            placeholder="예) 수업 입력에서 학생 순서를 바꾸고 싶어요"
          />
        </label>
      </MobileSheet>
    )
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="panel">
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault()
          void submit()
        }}
      >
        <div className={styles.formHead}>
          <h2 className={styles.formTitle}>의견 보내기</h2>
          <button type="button" className={styles.closeButton} aria-label="닫기" onClick={onClose}>
            <CloseIcon width={24} height={24} />
          </button>
        </div>
        <p className={styles.formHint}>필요한 기능이나 불편한 점을 알려주세요. 답변은 카카오톡으로 드려요.</p>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>내용</span>
          <Textarea
            value={feedback}
            onChange={(event) => setFeedback(event.target.value)}
            maxLength={1000}
            placeholder="예) 수업 입력에서 학생 순서를 바꾸고 싶어요"
          />
        </label>
        <div className={styles.actions}>
          <Button type="button" variant="ghost" size="form" className={styles.actionButton} onClick={onClose}>취소</Button>
          <Button type="submit" variant="primary" size="form" className={styles.actionButton} disabled={sending || feedback.trim().length === 0}>
            {sending ? '보내는 중' : '보내기'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
