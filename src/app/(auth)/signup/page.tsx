'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { auth } from '@/services/auth'
import { apiErrorMessage } from '@/lib/api/http'
import {
  dividerLineStyle,
  dividerStyle,
  fieldErrorStyle,
  fieldStyle,
  footerActionStyle,
  footerLineStyle,
  formStyle,
  headingStyle,
  hintStyle,
  labelStyle,
  lineButtonStyle,
  noticeStyle,
  okStyle,
  spacerStyle,
  submitButtonStyle,
  subtitleStyle,
  titleCompactStyle,
} from '../auth.css'
import AuthFrame from '../_components/AuthFrame'
import AuthSocialButtons from '../_components/AuthSocialButtons'
import Input from '@/components/common/Input/Input'
import Button from '@/components/common/Button/Button'
import SignupConsent, { signupConsentReady } from '@/components/auth/SignupConsent'
import { formatPhoneInput, normalizeKoreanMobile } from '@/lib/phone'
import { useCodeTimer } from '@/hooks/useCodeTimer'
import type { OauthProvider } from '@/services/auth'

const MIN_PASSWORD_LEN = 8

function SignupContent() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [phoneProof, setPhoneProof] = useState<string | null>(null)
  const [codeSent, setCodeSent] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirm, setPasswordConfirm] = useState('')
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [agreePrivacy, setAgreePrivacy] = useState(false)
  const [agreeEntrust, setAgreeEntrust] = useState(false)
  const [agreeAge, setAgreeAge] = useState(false)

  const router = useRouter()
  const passwordConfirmRef = useRef<HTMLInputElement>(null)
  const [pending, setPending] = useState<'send' | 'confirm' | 'submit' | null>(null)
  const [socialLoading, setSocialLoading] = useState<OauthProvider | null>(null)
  const [error, setError] = useState<string | null>(null)
  const codeTimer = useCodeTimer()

  const passwordsMismatch = passwordConfirm.length > 0 && password !== passwordConfirm
  const passwordTooShort = password.length > 0 && password.length < MIN_PASSWORD_LEN
  const normalizedPhone = normalizeKoreanMobile(phone)
  const canSubmit =
    phoneProof != null &&
    name.trim().length > 0 &&
    email.length > 0 &&
    password.length >= MIN_PASSWORD_LEN &&
    password === passwordConfirm &&
    signupConsentReady({ terms: agreeTerms, privacy: agreePrivacy, entrust: agreeEntrust, age: agreeAge }) &&
    pending == null

  const sendCode = async () => {
    setError(null)
    if (!normalizedPhone) {
      setError('전화번호는 010으로 시작하는 휴대폰 번호여야 합니다.')
      return
    }
    setPending('send')
    try {
      await auth.sendSignupCode(normalizedPhone)
      setCodeSent(true)
      codeTimer.start()
    } catch (err: unknown) {
      setError(apiErrorMessage(err, '인증 문자를 보내지 못했습니다.'))
    } finally {
      setPending(null)
    }
  }

  const confirmCode = async () => {
    setError(null)
    if (!normalizedPhone) {
      setError('전화번호는 010으로 시작하는 휴대폰 번호여야 합니다.')
      return
    }
    setPending('confirm')
    try {
      const proof = await auth.confirmSignupCode(normalizedPhone, code.trim())
      setPhoneProof(proof)
    } catch (err: unknown) {
      setError(apiErrorMessage(err, '인증번호가 올바르지 않습니다.'))
    } finally {
      setPending(null)
    }
  }

  const startSocial = async (provider: OauthProvider) => {
    setError(null)
    setSocialLoading(provider)
    try {
      const url = await auth.oauthUrl(provider)
      window.location.assign(url)
    } catch (err: unknown) {
      setError(apiErrorMessage(err, '소셜 가입을 열지 못했어요.'))
      setSocialLoading(null)
    }
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!phoneProof || !normalizedPhone) {
      setError('전화번호 인증을 먼저 끝내 주세요.')
      return
    }
    if (password !== passwordConfirm) {
      setError('비밀번호가 일치하지 않습니다.')
      passwordConfirmRef.current?.focus()
      return
    }
    setPending('submit')
    try {
      await auth.signup({
        email: email.trim(),
        password,
        name: name.trim(),
        phone: normalizedPhone,
        phoneProof,
        agreeTerms,
        agreePrivacy,
        agreeEntrust,
        agreeAge,
      })
      router.push('/login?joined=1')
    } catch (err: unknown) {
      setPhoneProof(null)
      setCode('')
      setCodeSent(false)
      codeTimer.clear()
      setError(apiErrorMessage(err, '회원가입에 실패했습니다. 잠시 후 다시 시도해주세요.'))
    } finally {
      setPending(null)
    }
  }

  return (
    <AuthFrame>
      <div className={headingStyle}>
        <h1 className={titleCompactStyle}>클랫 계정 만들기</h1>
        <p className={subtitleStyle}>선생님 정보만 입력하면 바로 시작할 수 있어요</p>
      </div>
      <div className={spacerStyle} />
      <AuthSocialButtons
        kakaoLabel="카카오로 가입하기"
        googleLabel="Google로 가입하기"
        disabled={socialLoading != null || pending != null}
        onKakao={() => startSocial('kakao')}
        onGoogle={() => startSocial('google')}
      />
      <div className={dividerStyle}>
        <span className={dividerLineStyle} />
        또는
        <span className={dividerLineStyle} />
      </div>
      <form className={formStyle} onSubmit={handleSignup}>
        <label className={fieldStyle}>
          <span className={labelStyle}>이름</span>
          <Input placeholder="예) 홍길동" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </label>
        <div className={fieldStyle}>
          <label className={labelStyle} htmlFor="signup-phone">전화번호</label>
          <Input
            id="signup-phone"
            placeholder="010-0000-0000"
            value={phone}
            onChange={(e) => {
              setPhone(formatPhoneInput(e.target.value))
              setPhoneProof(null)
              setCodeSent(false)
              setCode('')
              codeTimer.clear()
            }}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            disabled={phoneProof != null}
            trailing={phoneProof == null ? codeTimer.label : null}
          />
          <p className={hintStyle}>알림톡과 테스트 문자를 받을 번호예요.</p>
          {phoneProof == null && (
            <button type="button" className={lineButtonStyle} disabled={!normalizedPhone || pending != null} onClick={sendCode}>
              {pending === 'send' ? '보내는 중...' : '인증번호 받기'}
            </button>
          )}
          {phoneProof == null && codeSent && (
            <>
              <Input
                placeholder="인증번호 6자리"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                inputMode="numeric"
                autoComplete="one-time-code"
              />
              <button type="button" className={lineButtonStyle} disabled={code.length !== 6 || pending != null} onClick={confirmCode}>
                {pending === 'confirm' ? '확인 중...' : '인증 확인'}
              </button>
            </>
          )}
          {phoneProof != null && <p className={okStyle}>전화번호 인증이 끝났습니다.</p>}
        </div>
        <label className={fieldStyle}>
          <span className={labelStyle}>이메일</span>
          <Input
            placeholder="예) clat@clat.co.kr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            autoComplete="email"
          />
        </label>
        <label className={fieldStyle}>
          <span className={labelStyle}>비밀번호</span>
          <Input
            placeholder="8자 이상"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            autoComplete="new-password"
          />
          {passwordTooShort && <span className={fieldErrorStyle}>비밀번호는 {MIN_PASSWORD_LEN}자 이상이어야 합니다.</span>}
        </label>
        <label className={fieldStyle}>
          <span className={labelStyle}>비밀번호 확인</span>
          <Input
            placeholder="한 번 더 입력해 주세요"
            ref={passwordConfirmRef}
            value={passwordConfirm}
            onChange={(e) => setPasswordConfirm(e.target.value)}
            type="password"
            autoComplete="new-password"
          />
          {passwordsMismatch && <span className={fieldErrorStyle}>비밀번호가 일치하지 않습니다.</span>}
        </label>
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
        <Button
          variant="primary"
          size="md"
          shape="square"
          fullWidth
          type="submit"
          className={submitButtonStyle}
          disabled={!canSubmit}
        >
          {pending === 'submit' ? '가입 중...' : '회원가입'}
        </Button>
        {error && <p className={noticeStyle}>{error}</p>}
      </form>
      <div className={spacerStyle} />
      <p className={footerLineStyle}>
        이미 계정이 있나요?
        <Link href="/login" className={footerActionStyle}>로그인</Link>
      </p>
    </AuthFrame>
  )
}

export default function SignupPage() {
  return <SignupContent />
}
