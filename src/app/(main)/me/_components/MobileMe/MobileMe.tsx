'use client'

import { useState, type ReactNode } from 'react'
import { MobileAppBar, MobileSmallButton } from '@/components/mobile/MobileKit'
import { MobileActions, MobileButton, MobileDialog, MobileSheet } from '@/components/mobile/MobileUi'
import * as kit from '@/components/mobile/MobileKit.css'
import { useMobileBack } from '@/hooks/useMobileBack'
import { moneyLabel, type EnforcedBilling } from '@/lib/billingView'
import { formatPhoneInput } from '@/lib/phone'
import type { useBillingMe } from '../../_hooks/useBillingMe'
import type { useMyProfile } from '../../_hooks/useMyProfile'
import { displayPhone } from '../../_lib/meBilling'
import { initialFrom, MSG } from '../../_lib/meShared'
import { MeBillingPanel } from '../MeBillingPanel'
import { MeField, MeRow, MeSecretField, MeSection } from './MobileMeParts'
import * as styles from './MobileMe.css'

type Profile = ReturnType<typeof useMyProfile>
type Billing = ReturnType<typeof useBillingMe>

function withdrawNotes(billing: EnforcedBilling | null): string[] {
  const notes: string[] = [...MSG.withdrawStep1Desc]
  if (billing?.card) notes.push('등록된 카드는 지워지고, 30일 안에 다시 로그인해도 돌아오지 않아요.')
  if (billing && billing.unsettled_overage_amount > 0) {
    notes.push(`초과 사용료 ${moneyLabel(billing.unsettled_overage_amount)}이 지금 결제돼요.`)
  }
  if (billing?.current_period_paid) notes.push('이미 낸 이번 기간 요금은 환불되지 않아요.')
  return notes
}

export default function MobileMe({ profile, billing }: { profile: Profile; billing: Billing }) {
  const back = useMobileBack()
  const [editField, setEditField] = useState<'name' | 'phone'>('name')
  const user = profile.user
  const { enforced, billingOff } = billing

  if (profile.loading || !user) {
    return (
      <div className={kit.page}>
        <MobileAppBar title={MSG.pageTitle} onBack={back} />
        <p className={kit.empty}>{MSG.loading}</p>
      </div>
    )
  }

  const phone = displayPhone(user.phone)
  const planLabel = enforced?.plan.name ?? (billingOff ? '테스터' : '')
  const edit = (field: 'name' | 'phone') => {
    setEditField(field)
    profile.startEditName()
  }
  const cancelEdit = () => {
    if (!profile.nameSaving) profile.cancelEditName()
  }
  const editError = profile.nameError || profile.phoneError
  const secret = (value: string, onValue: (value: string) => void, disabled: boolean) => (
    <MeSecretField
      hasPassword={profile.hasPassword}
      value={value}
      onValue={onValue}
      sending={profile.codeSending}
      disabled={disabled}
      onSend={() => void profile.sendAccountCode()}
    />
  )
  const secretMissing = (value: string) => (profile.hasPassword ? !value : value.length !== 6)

  return (
    <div className={kit.page}>
      <MobileAppBar title={MSG.pageTitle} onBack={back} />
      <div className={styles.body}>
        <div className={styles.header}>
          <span className={styles.avatar} aria-hidden>
            {initialFrom(user.name)}
          </span>
          <div className={styles.headerCopy}>
            <div className={styles.nameRow}>
              <p className={styles.name}>{user.name}</p>
              {planLabel ? <span className={styles.brandText}>{planLabel}</span> : null}
            </div>
            <p className={styles.sub}>{[phone, user.email].filter(Boolean).join(', ')}</p>
          </div>
        </div>

        <div className={styles.sections}>
          <MeSection title="프로필">
            <MeRow label={MSG.nameLabel} tour="me-name" onEdit={() => edit('name')}>
              {user.name}
            </MeRow>
            <MeRow label={MSG.phoneLabel} tour="me-phone" onEdit={() => edit('phone')}>
              {phone}
            </MeRow>
            <MeRow label={MSG.emailLabel} editLabel="이메일 변경" onEdit={profile.openEmailModal}>
              {user.email}
            </MeRow>
          </MeSection>

          <MeBillingPanel
            user={user}
            enforced={enforced}
            invoices={billing.invoices}
            hasOlder={billing.hasOlderInvoices}
            loadingOlder={billing.loadingOlderInvoices}
            onLoadOlder={() => void billing.loadOlderInvoices()}
            mobile={{
              billingOff,
              between: (
                <MeSection title="로그인, 보안">
                  <MeRow label={MSG.emailLabel} editLabel="이메일 변경" onEdit={profile.openEmailModal}>
                    {user.email}
                  </MeRow>
                  <MeRow label="비밀번호" editLabel="비밀번호 변경" onEdit={profile.openPassModal}>
                    {profile.hasPassword ? '••••••••' : ''}
                  </MeRow>
                </MeSection>
              ),
            }}
          />

          <MeSection title="알림 설정">
            <p className={styles.caption}>알림은 모두 알림톡으로 보내져요.</p>
            <MeRow label="수신 번호">{phone}</MeRow>
          </MeSection>

          <MeSection title="계정">
            <MeRow label={MSG.joinedLabel}>{profile.joinedLabel}</MeRow>
            <div className={styles.item} data-wide="true">
              <div className={styles.itemValue}>
                <p className={styles.dangerTitle}>{MSG.dangerTitle}</p>
                <p className={styles.caption}>탈퇴하면 30일 동안 복구할 수 있고, 이후에는 데이터가 지워져요.</p>
              </div>
              <MobileSmallButton tone="danger" compact onClick={profile.startWithdraw}>
                {MSG.withdrawAction}
              </MobileSmallButton>
            </div>
          </MeSection>
        </div>
      </div>

      <FormSheet
        open={profile.editingName}
        title={editField === 'name' ? '이름 수정' : '전화번호 수정'}
        busy={profile.nameSaving}
        disabled={!profile.canSaveName}
        confirmLabel={profile.nameSaving ? '저장 중…' : MSG.save}
        error={editError}
        onClose={cancelEdit}
        onConfirm={() => void profile.onSaveName()}
      >
        {editField === 'name' ? (
          <MeField label={MSG.nameLabel} value={profile.name} onValue={profile.setName} maxLength={100} autoComplete="name" />
        ) : (
          <MeField
            label={MSG.phoneLabel}
            value={profile.phone}
            onValue={(value) => profile.setPhone(formatPhoneInput(value))}
            maxLength={13}
            inputMode="tel"
            autoComplete="tel"
            placeholder="010-0000-0000"
          />
        )}
        {profile.phoneChanged ? secret(profile.phoneSecret, profile.setPhoneSecret, profile.nameSaving) : null}
      </FormSheet>

      <FormSheet
        open={profile.emailModalOpen}
        title={MSG.emailModalTitle}
        subtitle={profile.hasPassword ? MSG.emailModalDesc : MSG.emailModalDescNoPassword}
        busy={profile.emailSaving}
        disabled={profile.emailSaving || !profile.nextEmail.trim() || secretMissing(profile.emailPass)}
        confirmLabel={profile.emailSaving ? '변경 중…' : MSG.changeEmail}
        error={profile.emailError}
        onClose={profile.closeEmailModal}
        onConfirm={() => void profile.onSaveEmail()}
      >
        <MeField
          label={MSG.newEmailLabel}
          type="email"
          value={profile.nextEmail}
          onValue={profile.setNextEmail}
          autoComplete="email"
          maxLength={254}
        />
        {secret(profile.emailPass, profile.setEmailPass, profile.emailSaving)}
      </FormSheet>

      <FormSheet
        open={profile.passModalOpen}
        title={MSG.passModalTitle}
        subtitle={MSG.passModalDesc}
        busy={profile.passSaving}
        disabled={!profile.passValid}
        confirmLabel={profile.passSaving ? '변경 중…' : MSG.changePassword}
        error={profile.passError || passHint(profile)}
        onClose={profile.closePassModal}
        onConfirm={() => void profile.onChangePassword()}
      >
        <MeField
          label={MSG.currentPassLabel}
          type="password"
          value={profile.currentPass}
          onValue={profile.setCurrentPass}
          autoComplete="current-password"
        />
        <MeField
          label={MSG.passwordNew}
          type="password"
          value={profile.newPass}
          onValue={profile.setNewPass}
          autoComplete="new-password"
          minLength={8}
        />
        <MeField
          label={MSG.passwordConfirm}
          type="password"
          value={profile.newPassConfirm}
          onValue={profile.setNewPassConfirm}
          autoComplete="new-password"
          minLength={8}
        />
      </FormSheet>

      <MobileDialog
        open={profile.withdrawStep === 'confirm'}
        centered
        tone="danger"
        title={MSG.withdrawStep1Title}
        description={withdrawNotes(enforced).join('\n')}
        confirmLabel={MSG.withdrawContinue}
        onClose={profile.closeWithdraw}
        onConfirm={() => profile.setWithdrawStep('password')}
      />

      <FormSheet
        open={profile.withdrawStep === 'password'}
        title={profile.hasPassword ? MSG.withdrawStep2Title : '인증번호를 확인해 주세요'}
        subtitle={profile.hasPassword ? MSG.withdrawStep2Desc : MSG.withdrawStep2DescNoPassword}
        busy={profile.withdrawSubmitting}
        disabled={profile.withdrawSubmitting || secretMissing(profile.withdrawPass)}
        confirmLabel={profile.withdrawSubmitting ? '처리 중…' : MSG.withdrawAction}
        danger
        error={profile.withdrawError}
        onClose={profile.closeWithdraw}
        onConfirm={() => void profile.onWithdraw()}
      >
        {secret(profile.withdrawPass, profile.setWithdrawPass, profile.withdrawSubmitting)}
      </FormSheet>
    </div>
  )
}

/** 버튼이 꺼진 이유를 알려 준다. */
function passHint({ currentPass, newPass, newPassConfirm }: Profile): string | null {
  if (!newPass) return null
  if (newPass.length >= 8 && newPass === currentPass) return MSG.passSameAsCurrent
  if (!newPassConfirm) return null
  if (newPass.length < 8) return MSG.passTooShort
  if (newPassConfirm.length >= newPass.length && newPass !== newPassConfirm) return MSG.passMismatch
  return null
}

function FormSheet({
  open,
  title,
  subtitle,
  busy,
  disabled,
  danger = false,
  confirmLabel,
  error,
  onClose,
  onConfirm,
  children,
}: {
  open: boolean
  title: string
  subtitle?: string
  busy: boolean
  disabled: boolean
  danger?: boolean
  confirmLabel: string
  error: string | null
  onClose: () => void
  onConfirm: () => void
  children: ReactNode
}) {
  return (
    <MobileSheet
      open={open}
      onClose={onClose}
      label={title}
      title={title}
      subtitle={subtitle}
      footer={
        <MobileActions>
          <MobileButton tone="gray" disabled={busy} onClick={onClose}>
            {MSG.cancel}
          </MobileButton>
          <MobileButton tone={danger ? 'danger' : 'primary'} disabled={disabled} onClick={onConfirm}>
            {confirmLabel}
          </MobileButton>
        </MobileActions>
      }
    >
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault()
          if (!disabled) onConfirm()
        }}
      >
        {children}
        {error ? (
          <p className={kit.error} role="alert">
            {error}
          </p>
        ) : null}
      </form>
    </MobileSheet>
  )
}
