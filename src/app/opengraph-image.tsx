import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = '클랫 (clat) — 학원 강사·원장용 수업 기록·학부모 알림톡 웹 서비스'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage() {
  const [font, logo] = await Promise.all([
    readFile(join(process.cwd(), 'src/assets/font/Pretendard-Bold.otf')),
    readFile(join(process.cwd(), 'public/images/landing/logo.png')),
  ])
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#F4F6FC',
          padding: '72px 80px',
        }}
      >
        <img src={logoSrc} width={241} height={80} alt="" />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontFamily: 'Pretendard',
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.28,
            letterSpacing: '-0.04em',
            color: '#1c1d26',
          }}
        >
          <span>학원 강사·원장용</span>
          <span>수업 기록·학부모 알림톡</span>
          <span style={{ color: '#3B51CC' }}>웹 서비스</span>
        </div>
        <div
          style={{
            display: 'flex',
            fontFamily: 'Pretendard',
            fontSize: 28,
            fontWeight: 700,
            color: '#3B51CC',
          }}
        >
          clat.co.kr
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'Pretendard', data: font, weight: 700, style: 'normal' }],
    },
  )
}
