'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import ConfirmModal from '@/components/common/ConfirmModal'
import { MobileDialog } from '@/components/mobile/MobileUi'
import { useIsPhone } from '@/hooks/useIsPhone'
import Modal from '@/components/common/Modal'
import {
  actionButtonStyle,
  actionsStyle,
  bodyStyle,
  copyStyle,
  leaveButtonStyle,
  saveButtonStyle,
  titleStyle,
} from './UnsavedChangesGuard.css'

const DEFAULT_TITLE = '저장하지 않은 변경이 있어요'
const DEFAULT_BODY = '이 페이지를 나갈까요?'

type LeaveTarget = string | 'back'

const LeaveContext = createContext<((target?: LeaveTarget) => void) | null>(null)

export function useRequestLeave() {
  const request = useContext(LeaveContext)
  const router = useRouter()
  return useCallback(
    (target: LeaveTarget = 'back') => {
      if (request) {
        request(target)
        return
      }
      if (target === 'back') router.back()
      else router.push(target)
    },
    [request, router],
  )
}

function leavingHref(anchor: HTMLAnchorElement): string | null {
  if (anchor.target === '_blank' || anchor.hasAttribute('download')) return null
  const href = anchor.getAttribute('href')
  if (!href || href.startsWith('#')) return null
  let url: URL
  try {
    url = new URL(anchor.href, window.location.href)
  } catch {
    return null
  }
  if (url.origin !== window.location.origin) return null
  if (url.pathname === window.location.pathname && url.search === window.location.search) return null
  return `${url.pathname}${url.search}${url.hash}`
}

/** 저장 전 이탈. 뒤로 가기, 다른 화면, 새로고침·창 닫기. */
export function UnsavedChangesGuard({
  dirty,
  title = DEFAULT_TITLE,
  description = DEFAULT_BODY,
  descriptions,
  confirmLabel,
  cancelLabel,
  appearance = 'default',
  onSave,
  mobileDialog = false,
  children,
}: {
  dirty: boolean
  title?: string
  description?: string
  descriptions?: string[]
  confirmLabel?: string
  cancelLabel?: string
  /** leave: 수업 입력에서 자동 저장이 실패한 뒤 나가는 확인 창. ai-leave: AI 피드백 화면. */
  appearance?: 'default' | 'leave' | 'ai-leave'
  /** 있으면 나가기 전에 저장하거나, 저장하지 않고 나갈 수 있다. */
  onSave?: () => Promise<boolean>
  /** 모바일에서는 모바일 확인 창으로 띄운다. */
  mobileDialog?: boolean
  children?: ReactNode
}) {
  const router = useRouter()
  const isPhone = useIsPhone()
  const dirtyRef = useRef(dirty)
  dirtyRef.current = dirty
  const onSaveRef = useRef(onSave)
  onSaveRef.current = onSave
  const pendingRef = useRef<LeaveTarget | null>(null)
  const [pendingHref, setPendingHref] = useState<LeaveTarget | null>(null)
  const [saving, setSaving] = useState(false)

  const closePrompt = () => {
    pendingRef.current = null
    setPendingHref(null)
  }

  const leaveNow = () => {
    const href = pendingRef.current
    closePrompt()
    // 모달을 닫는 상태 변경과 같은 턴에 이동하면 라우터가 그 이동을 무시한다.
    window.setTimeout(() => {
      dirtyRef.current = false
      if (!href || href === 'back') router.back()
      else router.push(href)
    }, 0)
  }

  const saveAndLeave = () => {
    const save = onSaveRef.current
    if (!save || saving) return
    setSaving(true)
    void save()
      .then((ok) => {
        if (ok) leaveNow()
      })
      .finally(() => setSaving(false))
  }

  const requestLeave = (target: LeaveTarget = 'back') => {
    if (!dirtyRef.current) {
      if (target === 'back') router.back()
      else router.push(target)
      return
    }
    pendingRef.current = target
    setPendingHref(target)
  }

  useEffect(() => {
    if (!dirty) return

    const returnUrl = window.location.href

    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!dirtyRef.current) return
      event.preventDefault()
      event.returnValue = ''
    }

    const onClick = (event: MouseEvent) => {
      if (!dirtyRef.current || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest('a')
      if (!(anchor instanceof HTMLAnchorElement)) return
      const href = leavingHref(anchor)
      if (!href) return
      event.preventDefault()
      event.stopPropagation()
      pendingRef.current = href
      setPendingHref(href)
    }

    const onPopState = (event: PopStateEvent) => {
      if (!dirtyRef.current) return
      const href = `${window.location.pathname}${window.location.search}${window.location.hash}`
      if (href === `${new URL(returnUrl).pathname}${new URL(returnUrl).search}`) return
      event.stopImmediatePropagation()
      window.history.pushState({ __NA: true }, '', returnUrl)
      if (!pendingRef.current) {
        pendingRef.current = href
        setPendingHref(href)
      }
    }

    window.addEventListener('beforeunload', onBeforeUnload)
    window.addEventListener('click', onClick, true)
    window.addEventListener('popstate', onPopState, true)
    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload)
      window.removeEventListener('click', onClick, true)
      window.removeEventListener('popstate', onPopState, true)
    }
  }, [dirty])

  const leaveLines = descriptions ?? [description]
  const leaveConfirmLabel =
    confirmLabel ??
    (appearance === 'ai-leave' ? '계속 편집하기' : onSave ? '저장하고 나가기' : '나가기')
  const leaveCancelLabel =
    cancelLabel ?? (appearance === 'ai-leave' || onSave ? '나가기' : '취소')

  return (
    <LeaveContext.Provider value={requestLeave}>
      {children}
      {(appearance === 'leave' || mobileDialog) && isPhone ? (
        <MobileDialog
          open={pendingHref !== null}
          centered
          onClose={closePrompt}
          onCancel={onSave ? leaveNow : closePrompt}
          onConfirm={onSave ? saveAndLeave : leaveNow}
          title={title}
          description={leaveLines.join('\n')}
          cancelLabel={leaveCancelLabel}
          confirmLabel={leaveConfirmLabel}
          busy={saving}
        />
      ) : appearance === 'leave' || appearance === 'ai-leave' ? (
        <Modal
          isOpen={pendingHref !== null}
          onClose={closePrompt}
          size="leave"
          overlay={appearance === 'ai-leave' ? 'dim' : 'default'}
          footer={
            <div className={actionsStyle}>
              <button
                type="button"
                className={`${actionButtonStyle} ${leaveButtonStyle}`}
                onClick={appearance === 'ai-leave' || onSave ? leaveNow : closePrompt}
                disabled={saving}
              >
                {leaveCancelLabel}
              </button>
              <button
                type="button"
                className={`${actionButtonStyle} ${saveButtonStyle}`}
                onClick={appearance === 'ai-leave' ? closePrompt : onSave ? saveAndLeave : leaveNow}
                disabled={saving}
              >
                {leaveConfirmLabel}
              </button>
            </div>
          }
        >
          <div className={copyStyle}>
            <h2 className={titleStyle}>{title}</h2>
            <p className={bodyStyle}>
              {leaveLines.map((line, index) => (
                <span key={line}>
                  {index > 0 ? <br /> : null}
                  {line}
                </span>
              ))}
            </p>
          </div>
        </Modal>
      ) : (
        <ConfirmModal
          isOpen={pendingHref !== null}
          title={title}
          descriptions={descriptions ?? [description]}
          confirmLabel={confirmLabel ?? (onSave ? '저장하기' : '나가기')}
          cancelLabel={cancelLabel ?? (onSave ? '저장하지 않고 나가기' : '취소')}
          onClose={closePrompt}
          onCancel={onSave ? leaveNow : undefined}
          onConfirm={onSave ? saveAndLeave : leaveNow}
        />
      )}
    </LeaveContext.Provider>
  )
}
