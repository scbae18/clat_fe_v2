import {
  googleButtonStyle,
  googleIconStyle,
  googleMarkStyle,
  kakaoButtonStyle,
  kakaoIconStyle,
  socialButtonStyle,
} from '../auth.css'

type Props = {
  kakaoLabel: string
  googleLabel: string
  disabled?: boolean
  onKakao: () => void
  onGoogle: () => void
}

export default function AuthSocialButtons({ kakaoLabel, googleLabel, disabled = false, onKakao, onGoogle }: Props) {
  return (
    <>
      <button type="button" className={`${socialButtonStyle} ${kakaoButtonStyle}`} disabled={disabled} onClick={onKakao}>
        <img src="/images/auth/kakao.png" alt="" width={34} height={34} className={kakaoIconStyle} />
        {kakaoLabel}
      </button>
      <button type="button" className={`${socialButtonStyle} ${googleButtonStyle}`} disabled={disabled} onClick={onGoogle}>
        <span className={googleMarkStyle}>
          <img src="/images/auth/google.png" alt="" width={19} height={19} className={googleIconStyle} />
        </span>
        {googleLabel}
      </button>
    </>
  )
}
