'use client'

import { Fragment, useEffect, useRef, useState } from 'react'
import { MobileIcon } from '@/components/mobile/MobileUi'
import { MobileNotice, MobilePillButton } from '@/components/mobile/MobileKit'
import { spaceAroundPhraseTokens } from '@/lib/fillMessagePhrase'
import { LESSON_ALIMTALK_CTA_LABEL, LESSON_ALIMTALK_FRAME_FOOTER } from '@/lib/lessonAlimtalkFrame'
import VariablePhraseField, {
  VARIABLE_INSERTS,
  type VariablePhraseFieldHandle,
} from '@/app/(main)/alimtalk/_components/VariablePhraseField/VariablePhraseField'
import * as send from '@/app/(main)/lesson/[id]/_components/MobileAlimtalk/MobileAlimtalk.css'
import {
  ToolsKakao,
  ToolsLead,
  ToolsPanel,
  ToolsScreen,
  ToolsTabs,
  ToolsTemplateLink,
  useTourAnchor,
} from '../../_components/MobileTools/MobileTools'
import * as tools from '../../_components/MobileTools/MobileTools.css'
import * as styles from './MobileGreeting.css'

type Tab = 'intro' | 'outro' | 'preview'

const TABS: Array<{ id: Tab; label: string }> = [
  { id: 'intro', label: '인트로' },
  { id: 'outro', label: '아웃트로' },
  { id: 'preview', label: '미리보기' },
]

const TOUR_TABS: Record<string, Tab> = {
  'alimtalk-intro': 'intro',
  'alimtalk-variables': 'intro',
  'alimtalk-outro': 'outro',
  'alimtalk-preview': 'preview',
}

const SAMPLE = '■ 오늘 수업 내용, 출결, 점수 등\n(수업 템플릿에서 정한 내용)'

function Phrase({ text, samples }: { text: string; samples: Record<string, string> }) {
  const parts = spaceAroundPhraseTokens(text).split(/(\{[^}]+\})/g)
  return (
    <p className={send.bubbleText}>
      {parts.map((part, index) =>
        part.startsWith('{') && part.endsWith('}') ? (
          <span key={index} className={tools.filled}>
            {samples[part] ?? part.slice(1, -1)}
          </span>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </p>
  )
}

export default function MobileGreeting({
  loading,
  saving,
  mock,
  intro,
  outro,
  header,
  samples,
  onIntro,
  onOutro,
  onSave,
}: {
  loading: boolean
  saving: boolean
  mock: boolean
  intro: string
  outro: string
  header: string
  samples: Record<string, string>
  onIntro: (value: string) => void
  onOutro: (value: string) => void
  onSave: () => void
}) {
  const [tab, setTab] = useState<Tab>('intro')
  const fieldRef = useRef<VariablePhraseFieldHandle>(null)
  const anchor = useTourAnchor()

  useEffect(() => {
    const next = anchor ? TOUR_TABS[anchor] : undefined
    if (next) setTab(next)
  }, [anchor])

  const isIntro = tab === 'intro'
  const name = isIntro ? '인트로' : '아웃트로'

  return (
    <ToolsScreen
      title="인사말"
      actions={
        loading ? null : (
          <MobilePillButton primary disabled={saving} onClick={onSave}>
            {saving ? '저장 중…' : '저장'}
          </MobilePillButton>
        )
      }
    >
      <ToolsTabs label="인사말" value={tab} items={TABS} onChange={setTab} />
      {loading ? null : (
        <>
          {mock ? (
            <div className={tools.inset}>
              <MobileNotice tone="warning">
                현재 모의 전송(mock) 모드입니다. 실제 카카오 알림톡은 발송되지 않아요.
              </MobileNotice>
            </div>
          ) : null}
          {tab === 'preview' ? (
            <div className={tools.fill}>
              <ToolsLead>{'실제로 받는 모습이에요.\n파란 글씨는 자동으로 채워지는 정보예요.'}</ToolsLead>
              <ToolsKakao fill tour="alimtalk-preview">
                <p className={send.bubbleText}>{header}</p>
                {intro.trim() ? <Phrase text={intro.trim()} samples={samples} /> : null}
                <p className={send.bubbleText}>{SAMPLE}</p>
                {outro.trim() ? <Phrase text={outro.trim()} samples={samples} /> : null}
                <p className={send.bubbleText}>{LESSON_ALIMTALK_FRAME_FOOTER}</p>
                <div className={send.cta}>{LESSON_ALIMTALK_CTA_LABEL}</div>
              </ToolsKakao>
            </div>
          ) : (
            <>
              <div className={tools.stack}>
                <ToolsLead>{'모든 반, 모든 문자(수업, 출결, 공지)에\n똑같이 들어가는 앞뒤 인사말이에요.'}</ToolsLead>
                <ToolsPanel
                  key={tab}
                  small
                  title={name}
                  hint={isIntro ? '문자 맨 앞에 들어가요' : '문자 맨 끝에 들어가요'}
                  tour={`alimtalk-${tab}`}
                >
                  <div className={styles.field}>
                    <VariablePhraseField
                      ref={fieldRef}
                      rememberCaret
                      value={isIntro ? intro : outro}
                      onChange={isIntro ? onIntro : onOutro}
                      placeholder="비워 두면 문자에 넣지 않아요"
                      ariaLabel={`${name} 문구`}
                    />
                  </div>
                  <div className={tools.group} data-tour={isIntro ? 'alimtalk-variables' : undefined}>
                    <h3 className={tools.label}>자동 정보 넣기</h3>
                    <p className={tools.hint}>누르면 커서 자리에 들어가고, 보낼 때 실제 정보로 바뀌어요.</p>
                    <div className={tools.chips}>
                      {VARIABLE_INSERTS.map((item) => (
                        <button
                          key={item.token}
                          type="button"
                          className={styles.insert}
                          aria-label={`${item.label} 넣기`}
                          onMouseDown={(event) => event.preventDefault()}
                          onClick={() => fieldRef.current?.insertToken(item.token)}
                        >
                          <MobileIcon name="tools-plus" size={16} />
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </ToolsPanel>
              </div>
              <ToolsTemplateLink muted>수업 내용(학습 내용, 출결, 점수 등)은 수업 템플릿에서 정해요.</ToolsTemplateLink>
            </>
          )}
        </>
      )}
    </ToolsScreen>
  )
}
