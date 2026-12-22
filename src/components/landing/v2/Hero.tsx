import Link from 'next/link'
import ScheduleListClockIcon from '@/assets/icons/icon-schedule-clock-list.svg'
import ScheduleChevronIcon from '@/assets/icons/icon-schedule-chevron.svg'
import CloseIcon from '@/assets/icons/plan/icon-x-close.svg'
import { KAKAO_URL } from './content'
import * as s from './landing.css'

export function Hero() {
  return (
    <section className={s.hero}>
      <div className={s.heroCopy}>
        <h1 className={s.heroTitle}>
          수업 기록부터
          <br />
          학부모 알림톡까지,
          <br />
          <span className={s.heroAccent}>클랫</span>에서
        </h1>
        <p className={s.heroSub}>
          간단한 수업 결과만 입력하면 학생별 학부모 문자까지 한번에
          <br />
          설치도, 미팅도 없이 가입한 날부터 바로 시작하세요
        </p>
        <div className={s.heroCtas}>
          <Link href="/signup" className={s.primaryCta}>
            무료로 시작하기
          </Link>
          <a href={KAKAO_URL} className={s.ghostCta} target="_blank" rel="noreferrer">
            문의하기
          </a>
        </div>
      </div>
      <div className={s.stage}>
        <div className={s.stageInner}>
          <div className={s.browser}>
            <div className={s.browserBar}>
              <span className={`${s.dot} ${s.dotRed}`} />
              <span className={`${s.dot} ${s.dotYellow}`} />
              <span className={`${s.dot} ${s.dotGreen}`} />
              <span className={s.urlPill}>clat.co.kr</span>
            </div>
            <img className={s.heroShot} src="/images/landing/hero-screen.png" alt="클랫 수업 입력 화면" />
          </div>
          <aside className={`${s.floatCard} ${s.reserve}`} aria-hidden="true">
            <div className={s.reserveHead}>
              예약된 알림톡
              <span className={s.count}>2</span>
              <span className={s.reserveClose}>
                <CloseIcon width={24} height={24} />
              </span>
            </div>
            <div>
              <div className={s.reserveItem}>
                <span className={s.reserveClock}>
                  <ScheduleListClockIcon width={16} height={16} />
                </span>
                <div className={s.reserveText}>
                  <p className={s.reserveTitle}>23:21 발송 예약</p>
                  <p className={s.reserveMeta}>
                    <span className={s.reserveClass}>중등2학년반</span>
                    <span>12월 8일 수업</span>
                    <span>(12명)</span>
                  </p>
                </div>
                <ScheduleChevronIcon className={s.reserveChevron} width={16} height={16} />
              </div>
              <div className={s.reserveItem}>
                <span className={s.reserveClock}>
                  <ScheduleListClockIcon width={16} height={16} />
                </span>
                <div className={s.reserveText}>
                  <p className={s.reserveTitle}>22:23 발송 예약</p>
                  <p className={s.reserveMeta}>
                    <span className={s.reserveClass}>중등2학년반</span>
                    <span>12월 8일 수업</span>
                    <span>(24명)</span>
                  </p>
                </div>
                <ScheduleChevronIcon className={s.reserveChevron} width={16} height={16} />
              </div>
            </div>
          </aside>
          <aside className={`${s.floatCard} ${s.todo}`} aria-hidden="true">
            <div className={s.todoTop}>
              <span className={s.checkbox} />
              <p className={s.todoText}>워크북 240번까지 풀고 오답검사,...</p>
            </div>
            <span className={s.classTag}>고1 내신반</span>
          </aside>
          <div className={s.fade} />
        </div>
      </div>
    </section>
  )
}
