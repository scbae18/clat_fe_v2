import { ReactNode } from 'react'
import Link from 'next/link'
import {
  brandNameStyle,
  brandStyle,
  formAreaStyle,
  formColumnStyle,
  legalStyle,
  logoStyle,
  mainStyle,
  pageStyle,
  panelStyle,
} from '../auth.css'
import FeatureSlides from './FeatureSlides'

export default function AuthFrame({ children }: { children: ReactNode }) {
  return (
    <div className={pageStyle}>
      <div className={mainStyle}>
        <div className={brandStyle}>
          <img src="/images/auth/logo-mark.svg" alt="" width={30} height={30} className={logoStyle} />
          <span className={brandNameStyle}>클랫</span>
        </div>
        <div className={formAreaStyle}>
          <div className={formColumnStyle}>{children}</div>
        </div>
        <p className={legalStyle}>
          <Link href="/terms">이용약관</Link>
          <span aria-hidden="true"> · </span>
          <Link href="/privacy">개인정보 처리방침</Link>
        </p>
      </div>
      <aside className={panelStyle} aria-label="클랫 기능 소개">
        <FeatureSlides />
      </aside>
    </div>
  )
}
