import Link from 'next/link'
import { business } from '@/content/legal/business'
import { benefits, quotes } from './content'
import * as s from './landing.css'

export function Quotes() {
  return (
    <section className={s.section} aria-labelledby="quotes-title">
      <div className={s.quoteHead}>
        <h2 id="quotes-title" className={s.quoteTitle}>
          선생님, 혹시
          <br />
          이런 적 있으셨나요?
        </h2>
        <p className={s.quoteLead}>
          클랫 팀이 학원 선생님 56명을 직접 인터뷰해 보니 강사 1명이 일주일에 7~10시간을
          <br />
          수업 밖 행정에 쓰고 있었어요. 수업 외에 쓰는 시간이 생각보다 훨씬 많다는 것,
          <br />
          클랫은 바로 이 문제에서 출발했어요.
        </p>
      </div>
      <div className={s.quoteGrid}>
        {quotes.map((quote) => (
          <article key={quote.tag} className={s.quoteCard}>
            <p className={s.quoteBody}>
              {quote.lines.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </p>
            <p className={s.quoteTag}>{quote.tag}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Benefits() {
  return (
    <section className={s.benefits} aria-labelledby="benefit-title">
      <div className={s.benefitHead}>
        <div className={s.appIcon}>
          <img src="/images/landing/app-mark.svg" alt="" width={54} height={54} />
        </div>
        <h2 id="benefit-title" className={s.benefitTitle}>
          이런 선생님을 위해
          <br />
          <span className={s.heroAccent}>클랫</span>을 만들었어요
        </h2>
      </div>
      <div className={s.benefitRow}>
        <div className={s.ghostTicket} aria-hidden="true" />
        {benefits.map((item, index) => (
          <article
            key={item.title}
            className={index === 1 ? `${s.benefitCard} ${s.benefitCardCenter}` : s.benefitCard}
          >
            <img className={s.benefitIcon} src={item.icon} alt="" width={item.size} height={item.size} />
            <h3 className={index === 1 ? `${s.benefitName} ${s.benefitNameCenter}` : s.benefitName}>
              {item.title}
            </h3>
            <p className={s.benefitBody}>{item.body}</p>
          </article>
        ))}
        <div className={s.ghostTicket} aria-hidden="true" />
      </div>
    </section>
  )
}

const features = [
  { icon: '/images/landing/glyph-lesson.svg', w: 39, h: 39, name: '수업 입력', desc: '출결 · 점수 · 과제' },
  { icon: '/images/landing/glyph-talk.svg', w: 39, h: 33, name: '알림톡', desc: '공지 · 보낸 문자' },
  { icon: '/images/landing/glyph-report.svg', w: 39, h: 36, name: '학습 리포트', desc: '학부모가 링크로 확인' },
]

const featuresRight = [
  { icon: '/images/landing/glyph-student.svg', w: 25, h: 39, name: '학생 · 반 관리', desc: '엑셀로 한 번에 등록' },
]

export function ForTeachers() {
  return (
    <section className={s.forTeachers}>
      <h2 className={s.centerTitle}>
        학원용 프로그램 말고, <span className={s.heroAccent}>강사님</span>을 위한 프로그램
      </h2>
      <p className={s.centerSub}>
        학원 운영 전체가 아니라, 매일 수업하는
        <br />
        강사님의 하루에 맞춰 만들었어요.
      </p>
      <div className={s.laptopStage}>
        <div className={`${s.featureCol} ${s.featureLeft}`}>
          {features.map((item) => (
            <FeatureCard key={item.name} {...item} />
          ))}
        </div>
        <div className={s.laptop}>
          <div className={s.lid}>
            <img className={s.lidScreen} src="/images/landing/laptop-screen.png" alt="강사 수업 입력 화면이 노트북에 열려 있습니다." />
          </div>
          <div className={s.base}>
            <span className={s.notch} />
          </div>
        </div>
        <div className={`${s.featureCol} ${s.featureRight}`}>
          {featuresRight.map((item) => (
            <FeatureCard key={item.name} {...item} />
          ))}
          <article className={s.featureCard}>
            <span className={s.glyphBox} aria-hidden="true">
              <TemplateGlyph />
            </span>
            <span>
              <p className={s.featureName}>수업 도구</p>
              <p className={s.featureDesc}>템플릿 · AI 조교</p>
            </span>
          </article>
        </div>
      </div>
    </section>
  )
}

function FeatureCard({ icon, w, h, name, desc }: { icon: string; w: number; h: number; name: string; desc: string }) {
  return (
    <article className={s.featureCard}>
      <span className={s.glyphBox}>
        <img src={icon} alt="" width={w} height={h} />
      </span>
      <span>
        <p className={s.featureName}>{name}</p>
        <p className={s.featureDesc}>{desc}</p>
      </span>
    </article>
  )
}

function TemplateGlyph() {
  return (
    <svg width="39" height="39" viewBox="0 0 44 44" aria-hidden="true">
      <rect x="12" y="2.5" width="26.9" height="34" rx="1.4" fill="#A3BAED" />
      <rect x="25.5" y="2.5" width="13.4" height="34" rx="1.4" fill="#5774DA" />
      <rect x="5" y="7.5" width="26.9" height="34" rx="1.4" fill="#E0E7F9" />
      <rect x="18.5" y="7.5" width="13.4" height="34" rx="1.4" fill="#C8D5F5" />
      <rect x="9.3" y="13.2" width="15.6" height="5.7" rx="0.7" fill="#5774DA" />
      <rect x="9.3" y="22.4" width="18.4" height="2.1" rx="0.7" fill="#A3BAED" />
      <rect x="9.3" y="27.3" width="14.2" height="2.1" rx="0.7" fill="#A3BAED" />
      <rect x="9.3" y="32.3" width="17" height="2.1" rx="0.7" fill="#A3BAED" />
    </svg>
  )
}

const audience = [
  {
    role: '선생님',
    tone: 'on' as const,
    points: ['주 7~10시간 행정 시간 절약', '학부모 문자는 AI 조교가 작성'],
  },
  {
    role: '학부모',
    tone: 'off' as const,
    points: ['수업 · 출결 · 과제를 카톡으로', '앱 설치 없이 링크로 확인'],
  },
  {
    role: '학생',
    tone: 'off' as const,
    points: ['수업 기록과 성취도가 쌓여요', '숙제 · 보강을 놓치지 않아요'],
  },
  {
    role: '원장님',
    tone: 'off' as const,
    points: ['선생님 개인 구독, 도입 부담 없음', '반 · 템플릿별 일관된 운영'],
  },
]

export function Audience() {
  return (
    <section className={s.section}>
      <h2 className={s.audienceTitle}>
        행정은 <span className={s.heroAccent}>클랫</span>이, 수업은 선생님이,
        <br />
        안심은 학부모에게
      </h2>
      <div className={s.capsules}>
        {audience.map((item) => (
          <article key={item.role} className={`${s.capsule} ${item.tone === 'on' ? s.capsuleOn : s.capsuleOff}`}>
            <span className={`${s.role} ${item.tone === 'on' ? s.roleOn : s.roleOff}`}>{item.role}</span>
            <div className={s.points}>
              {item.points.map((point) => (
                <p key={point} className={s.point}>
                  <img src={item.tone === 'on' ? '/images/landing/check-light.svg' : '/images/landing/check-dark.svg'} alt="" width={20} height={20} />
                  {point}
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function SplitCta() {
  return (
    <section className={s.split}>
      <div className={s.splitBlue}>
        <h2 className={s.splitTitle}>
          <span>수업 외 행정에 쓰던 시간,</span>
          <span>클랫이 돌려드립니다</span>
        </h2>
        <p className={s.splitBody}>설치도, 미팅도 없이 가입한 날부터 바로.</p>
        <Link href="/signup" className={s.splitBtnLight}>
          클랫 시작하기
        </Link>
      </div>
      <div className={s.splitDark}>
        <h2 className={s.splitTitle}>궁금한 점이 있으신가요?</h2>
        <p className={s.splitBody}>
          자주 묻는 질문을 확인하거나
          <br />
          인스타그램 @clat.official로 문의해 주세요.
        </p>
        <a href="#faq" className={s.splitBtnDark}>
          자주 묻는 질문 보기
        </a>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className={s.footer}>
      <div>
        <img className={s.footerLogo} src="/images/landing/logo.png" alt="클랫" width={79} height={26} />
        <p className={s.footerTag}>클랫은 학원 강사·원장용 수업 기록·학부모 알림톡 웹 서비스다.</p>
        <p className={s.footerCopy}>© clat. All rights reserved.</p>
        <address className={s.footerBiz}>
          <p>
            상호 {business.name} · 대표 {business.representative}
          </p>
          <p>{business.address}</p>
          <p>
            <a href={`tel:${business.phoneTel}`}>{business.phone}</a>
            {' · '}
            <a href={`mailto:${business.email}`}>{business.email}</a>
          </p>
          <p>사업자등록번호 {business.registrationNumber}</p>
          <p>호스팅 {business.hosting}</p>
          <p>개인정보 보호책임자 {business.privacyOfficer}</p>
          <p>통신판매업 신고번호 {business.mailOrderNumber}</p>
        </address>
      </div>
      <nav className={s.footerLinks} aria-label="하단 메뉴">
        <Link href="/terms">이용약관</Link>
        <Link href="/privacy" className={s.footerStrong}>
          개인정보처리방침
        </Link>
        <a href="https://open.kakao.com/o/seokNvki" target="_blank" rel="noreferrer">
          고객센터
        </a>
        <Link href="/help">도움말 · 소식</Link>
      </nav>
    </footer>
  )
}
