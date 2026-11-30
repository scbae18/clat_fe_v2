'use client'

import { useRef, useState, Suspense } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { auth } from '@/services/auth'
import { useUserStore } from '@/stores/userStore'
import { ACCOUNT_PENDING_MESSAGE } from '@/components/auth/PendingApprovalModal'
import {
  dividerLineStyle,
  dividerStyle,
  fieldStyle,
  footerActionStyle,
  footerLineStyle,
  footerStyle,
  formStyle,
  headingStyle,
  joinedStyle,
  labelStyle,
  noticeStyle,
  spacerStyle,
  submitButtonStyle,
  subtitleStyle,
  titleStyle,
} from '../auth.css'
import AuthFrame from '../_components/AuthFrame'
import AuthSocialButtons from '../_components/AuthSocialButtons'
import Input from '@/components/common/Input/Input'
import Button from '@/components/common/Button/Button'
import { apiErrorMessage } from '@/lib/api/http'
import type { OauthProvider } from '@/services/auth'

function LoginContent() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const router = useRouter()
  const searchParams = useSearchParams()
  const passwordRef = useRef<HTMLInputElement>(null)
  const joined = searchParams.get('joined') === '1'
  const [isLoading, setIsLoading] = useState(false)
  const [socialLoading, setSocialLoading] = useState<OauthProvider | null>(null)
  const [error, setError] = useState<string | null>(null)
  const setUser = useUserStore((s) => s.setUser)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      const user = await auth.login({ email, password })
      setUser(user)

      const redirect = searchParams.get('redirect')
      const safeRedirect =
        redirect &&
        redirect.startsWith('/') &&
        !redirect.startsWith('//') &&
        redirect !== '/'
          ? redirect
          : '/home'
      router.push(safeRedirect)
    } catch (err: unknown) {
      const response = (err as { response?: { data?: { error?: { code?: string; message?: string }; message?: string } } }).response
      const code = response?.data?.error?.code
      const message =
        code === 'ACCOUNT_PENDING'
          ? ACCOUNT_PENDING_MESSAGE
          : (response?.data?.error?.message ??
            response?.data?.message ??
            '이메일 또는 비밀번호를 확인해주세요.')
      setError(message)
      passwordRef.current?.focus()
    } finally {
      setIsLoading(false)
    }
  }

  const startSocial = async (provider: OauthProvider) => {
    setError(null)
    setSocialLoading(provider)
    try {
      const url = await auth.oauthUrl(provider)
      window.location.assign(url)
    } catch (err: unknown) {
      setError(apiErrorMessage(err, '소셜 로그인을 열지 못했어요.'))
      setSocialLoading(null)
    }
  }

  return (
    <AuthFrame>
      <div className={headingStyle}>
        <h1 className={titleStyle}>클랫에 로그인</h1>
        <p className={subtitleStyle}>로그인하고 바로 시작해 보세요</p>
      </div>
      <div className={spacerStyle} />
      <AuthSocialButtons
        kakaoLabel="카카오로 시작하기"
        googleLabel="Google로 시작하기"
        disabled={socialLoading != null}
        onKakao={() => startSocial('kakao')}
        onGoogle={() => startSocial('google')}
      />
      <div className={dividerStyle}>
        <span className={dividerLineStyle} />
        또는
        <span className={dividerLineStyle} />
      </div>
      <form className={formStyle} onSubmit={handleLogin}>
        <label className={fieldStyle}>
          <span className={labelStyle}>이메일</span>
          <Input
            placeholder="이메일을 입력해 주세요"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            autoComplete="email"
          />
        </label>
        <label className={fieldStyle}>
          <span className={labelStyle}>비밀번호</span>
          <Input
            placeholder="비밀번호를 입력해 주세요"
            ref={passwordRef}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            autoComplete="current-password"
          />
        </label>
        <Button
          variant="primary"
          size="md"
          shape="square"
          fullWidth
          type="submit"
          className={submitButtonStyle}
          disabled={!email || !password || isLoading}
        >
          {isLoading ? '로그인 중...' : '로그인'}
        </Button>
        {joined && !error && (
          <p className={joinedStyle}>{`가입 신청이 완료됐어요.\n${ACCOUNT_PENDING_MESSAGE}`}</p>
        )}
        {error && <p className={noticeStyle}>{error}</p>}
      </form>
      <div className={spacerStyle} />
      <div className={footerStyle}>
        <p className={footerLineStyle}>
          아직 계정이 없나요?
          <Link href="/signup" className={footerActionStyle}>회원가입</Link>
        </p>
        <p className={footerLineStyle}>
          비밀번호를 잊으셨나요?
          <Link href="/find-password" className={footerActionStyle}>비밀번호 찾기</Link>
        </p>
      </div>
    </AuthFrame>
  )
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginContent />
    </Suspense>
  )
}
