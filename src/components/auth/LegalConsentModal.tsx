'use client'

import { useState } from 'react'
import Modal from '@/components/common/Modal/Modal'
import Button from '@/components/common/Button/Button'
import Text from '@/components/common/Text/Text'
import { auth } from '@/services/auth'
import { apiErrorMessage } from '@/lib/api/http'
import { useLogout } from '@/hooks/useLogout'
import { useUserStore } from '@/stores/userStore'
import SignupConsent, { signupConsentReady } from './SignupConsent'
import { footerStackStyle, stackStyle } from './IdentityVerificationModal.css'

export default function LegalConsentModal() {
  const user = useUserStore((s) => s.user)
  const setUser = useUserStore((s) => s.setUser)
  const logout = useLogout()
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [agreePrivacy, setAgreePrivacy] = useState(false)
  const [agreeEntrust, setAgreeEntrust] = useState(false)
  const [agreeAge, setAgreeAge] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const consentReady = signupConsentReady({ terms: agreeTerms, privacy: agreePrivacy, entrust: agreeEntrust, age: agreeAge })
  const open = Boolean(user?.needs_legal_consent && !user.needs_identity_verification)

  const confirm = async () => {
    setError(null)
    setIsLoading(true)
    try {
      const next = await auth.acceptLegalConsent({ agreeTerms, agreePrivacy, agreeEntrust, agreeAge })
      setUser(next)
    } catch (err: unknown) {
      setError(apiErrorMessage(err, '동의를 저장하지 못했습니다.'))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Modal
      isOpen={open}
      onClose={() => undefined}
      size="sm"
      footer={
        <div className={footerStackStyle}>
          <Button variant="primary" size="md" shape="capsule" fullWidth type="button" disabled={!consentReady || isLoading} onClick={confirm}>
            동의하고 시작
          </Button>
          {error && <Text variant="bodyMd" color="error500">{error}</Text>}
          <Button
            variant="ghost"
            size="md"
            shape="capsule"
            fullWidth
            type="button"
            disabled={isLoggingOut}
            onClick={() => {
              setIsLoggingOut(true)
              void logout()
            }}
          >
            로그아웃
          </Button>
        </div>
      }
    >
      <div className={stackStyle}>
        <Text variant="headingMd" color="gray700">서비스 이용 동의가 필요해요</Text>
        <Text variant="bodyMd" color="gray500">
          세 가지에 동의해야 이 계정을 사용할 수 있어요.
        </Text>
        <SignupConsent
          terms={agreeTerms}
          privacy={agreePrivacy}
          entrust={agreeEntrust}
          onTerms={setAgreeTerms}
          onPrivacy={setAgreePrivacy}
          onEntrust={setAgreeEntrust}
          age={agreeAge}
          onAge={setAgreeAge}
        />
      </div>
    </Modal>
  )
}
