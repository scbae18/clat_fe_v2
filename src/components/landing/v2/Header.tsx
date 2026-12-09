'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getCookie } from 'cookies-next'
import * as s from './landing.css'

const LINKS = [
  { href: '#features', label: '기능 소개' },
  { href: '/help', label: '사용 가이드' },
  { href: '#pricing', label: '요금제' },
  { href: '/help', label: '도움말 · 소식' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [authed, setAuthed] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    setAuthed(Boolean(getCookie('signedIn')))
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const startHref = authed ? '/home' : '/signup'
  const loginHref = authed ? '/home' : '/login'

  return (
    <header className={scrolled ? `${s.header} ${s.headerScrolled}` : s.header}>
      <Link href="/" aria-label="클랫 홈">
        <img className={s.logo} src="/images/landing/logo.png" alt="클랫" width={91} height={30} />
      </Link>
      <nav className={s.nav} aria-label="주요 메뉴">
        {LINKS.map((item) => (
          <Link key={item.label} href={item.href} className={s.navLink}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className={s.headerActions}>
        <button type="button" className={s.menuBtn} aria-expanded={open} aria-label="메뉴" onClick={() => setOpen((v) => !v)}>
          <span className={s.menuIcon}>
            <span className={s.menuBar} />
            <span className={s.menuBar} />
            <span className={s.menuBar} />
          </span>
        </button>
        <Link href={loginHref} className={s.loginBtn}>
          로그인
        </Link>
        <Link href={startHref} className={s.startBtn}>
          시작하기
        </Link>
      </div>
      {open ? (
        <nav className={s.mobileNav} aria-label="모바일 메뉴">
          {LINKS.map((item) => (
            <Link key={item.label} href={item.href} className={s.navLink} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  )
}
