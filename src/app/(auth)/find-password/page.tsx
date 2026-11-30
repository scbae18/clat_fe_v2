'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { auth } from '@/services/auth'
import { apiErrorMessage } from '@/lib/api/http'
import {
  fieldStyle,
  footerActionStyle,
  footerLineStyle,
  formStyle,
  headingStyle,
  hintStyle,
  labelStyle,
  lineButtonStyle,
  noticeStyle,
  spacerStyle,
  submitButtonStyle,
  subtitleStyle,
  titleCompactStyle,
} from '../auth.css'
import AuthFrame from '../_components/AuthFrame'
import Input from '@/components/common/Input/Input'
import Button from '@/components/common/Button/Button'

const MIN_PASSWORD_LEN = 8

export default function FindPasswordPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [sent, setSent] = useState(false)
  const [password, setPassword] = useState('')
  const [passwordConfirm, setPasswordConfirm] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const sendCode = async () => {
    setError(null)
    setIsLoading(true)
    try {
      await auth.sendAccountCode('reset', email.trim())
      setSent(true)
    } catch (err: unknown) {
      setError(apiErrorMessage(err, '인증 문자를 보내지 못했습니다.'))
    } finally {
      setIsLoading(false)
    }
  }

  const reset = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (password.length < MIN_PASSWORD_LEN) {
      setError(`비밀번호는 ${MIN_PASSWORD_LEN}자 이상이어야 합니다.`)
      return
    }
    if (password !== passwordConfirm) {
      setError('비밀번호가 일치하지 않습니다.')
      return
    }
    setIsLoading(true)
    try {
      await auth.resetPassword({ email: email.trim(), code: code.trim(), new_password: password })
      router.push('/login')
    } catch (err: unknown) {
      setError(apiErrorMessage(err, '비밀번호를 바꾸지 못했습니다.'))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthFrame>
      <div className={headingStyle}>
        <h1 className={titleCompactStyle}>비밀번호 찾기</h1>
        <p className={subtitleStyle}>등록된 휴대폰으로 인증한 뒤 새 비밀번호를 설정해요</p>
      </div>
      <div className={spacerStyle} />
      <form className={formStyle} onSubmit={reset}>
        <label className={fieldStyle}>
          <span className={labelStyle}>이메일</span>
          <Input
            placeholder="가입한 이메일을 입력해 주세요"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setSent(false)
              setCode('')
            }}
            type="email"
            autoComplete="email"
          />
        </label>
        <label className={fieldStyle}>
          <span className={labelStyle}>새 비밀번호</span>
          <Input
            placeholder="8자 이상"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            autoComplete="new-password"
          />
        </label>
        <label className={fieldStyle}>
          <span className={labelStyle}>새 비밀번호 확인</span>
          <Input
            placeholder="한 번 더 입력해 주세요"
            value={passwordConfirm}
            onChange={(e) => setPasswordConfirm(e.target.value)}
            type="password"
            autoComplete="new-password"
          />
        </label>
        <p className={hintStyle}>인증번호는 이 계정에 등록된 휴대폰으로 갑니다.</p>
        <button type="button" className={lineButtonStyle} disabled={!email || isLoading} onClick={sendCode}>
          {isLoading && !sent ? '보내는 중...' : '인증번호 받기'}
        </button>
        {sent && (
          <>
            <p className={hintStyle}>등록된 번호로 문자를 보냈습니다. 번호가 없는 계정은 문자가 가지 않습니다.</p>
            <label className={fieldStyle}>
              <span className={labelStyle}>인증번호</span>
              <Input
                placeholder="인증번호 6자리"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                inputMode="numeric"
                autoComplete="one-time-code"
              />
            </label>
          </>
        )}
        <Button
          variant="primary"
          size="md"
          shape="square"
          fullWidth
          type="submit"
          className={submitButtonStyle}
          disabled={!sent || code.length !== 6 || password.length < MIN_PASSWORD_LEN || isLoading}
        >
          {isLoading && sent ? '변경 중...' : '비밀번호 변경'}
        </Button>
        {error && <p className={noticeStyle}>{error}</p>}
      </form>
      <div className={spacerStyle} />
      <p className={footerLineStyle}>
        비밀번호가 생각나셨나요?
        <Link href="/login" className={footerActionStyle}>로그인</Link>
      </p>
    </AuthFrame>
  )
}
