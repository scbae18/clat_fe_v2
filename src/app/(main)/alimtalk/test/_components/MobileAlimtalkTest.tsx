'use client'

import { useId, useState } from 'react'
import { MobileIcon } from '@/components/mobile/MobileUi'
import { MobileChip, MobileChoiceCard, MobileNotice, MobilePillButton } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import type { AlimtalkTestKind, BroadcastNoticeType } from '@/services/alimtalk'
import {
  ToolsGroup,
  ToolsLead,
  ToolsPanel,
  ToolsScreen,
} from '@/app/(main)/tools/_components/MobileTools/MobileTools'
import * as tools from '@/app/(main)/tools/_components/MobileTools/MobileTools.css'
import { BROADCAST_NOTICE_HINT, BROADCAST_NOTICE_LABEL, BROADCAST_NOTICE_TYPES } from '../../broadcast/_lib/broadcastNotice'
import type { LessonTestValue } from '../LessonTestTable'
import * as styles from './MobileAlimtalkTest.css'

const SEND_LABEL: Record<AlimtalkTestKind, string> = {
  LESSON: '이 내용으로 받아보기',
  ATTENDANCE: '출결 문자 받아보기',
  BROADCAST: '이 공지로 받아보기',
}

const digits = (value: string) => value.replace(/[^\d.]/g, '').slice(0, 20)

export default function MobileAlimtalkTest({
  kinds,
  phone,
  remaining,
  limit,
  mock,
  panel,
  noticeType,
  sending,
  blocked,
  onPanel,
  onNoticeType,
  onLesson,
  onSend,
}: {
  kinds: Array<{ kind: AlimtalkTestKind; label: string }>
  phone: string | null
  remaining: number | null
  limit: number
  mock: boolean
  panel: AlimtalkTestKind
  noticeType: BroadcastNoticeType
  sending: boolean
  blocked: boolean
  onPanel: (kind: AlimtalkTestKind) => void
  onNoticeType: (type: BroadcastNoticeType) => void
  onLesson: (value: LessonTestValue) => void
  onSend: (kind: AlimtalkTestKind) => void
}) {
  const contentId = useId()
  const [lesson, setLesson] = useState<LessonTestValue>({
    content: '',
    attendance: null,
    score: '',
    scoreMax: '100',
    homework: null,
  })
  const update = (patch: Partial<LessonTestValue>) => {
    const next = { ...lesson, ...patch }
    setLesson(next)
    onLesson({ ...next, content: next.content.trim() })
  }

  return (
    <ToolsScreen
      title="테스트"
      actions={
        <MobilePillButton primary disabled={blocked} onClick={() => onSend(panel)}>
          {sending ? '보내는 중…' : SEND_LABEL[panel]}
        </MobilePillButton>
      }
    >
      <ToolsLead>
        {'학생에게는 보내지 않고 내 휴대폰으로만 받아봐요.\n문구와 자동 정보가 어떻게 들어가는지 확인할 때 써요.'}
      </ToolsLead>
      {mock ? (
        <div className={tools.inset}>
          <MobileNotice tone="warning">지금은 모의 모드라 실제 도착하지 않아요.</MobileNotice>
        </div>
      ) : null}
      <div className={tools.stack}>
        <ToolsPanel>
          <div className={styles.info} data-tour="alimtalk-test-phone">
            <h2 className={tools.heading}>알림톡 테스트</h2>
            <p className={styles.phone}>{phone ? `받는 번호 ${phone}` : '받는 번호 없음'}</p>
            <p className={styles.remain}>
              {remaining == null ? (
                '오늘 남은 테스트를 확인하는 중이에요.'
              ) : (
                <>
                  오늘 남은 테스트 <strong>{`${remaining} / ${limit}회`}</strong>
                </>
              )}
            </p>
          </div>
          <div className={tools.stack} role="group" aria-label="문자 종류" data-tour="alimtalk-test-kinds">
            {kinds.map((item) => (
              <button
                key={item.kind}
                type="button"
                className={styles.kind}
                aria-pressed={panel === item.kind}
                onClick={() => onPanel(item.kind)}
              >
                {item.label}
                <MobileIcon name={panel === item.kind ? 'chevron-right-brand' : 'chevron-right-sub'} size={16} />
              </button>
            ))}
          </div>
        </ToolsPanel>

        {panel === 'LESSON' ? (
          <ToolsPanel
            title="수업 문자 내용"
            desc="입력한 내용으로 테스트 문자를 보내요. 비워 두면 예시 문구로 채워져요."
            gap="lg"
          >
            <ToolsGroup label="오늘 수업 내용" htmlFor={contentId}>
              <input
                id={contentId}
                className={tools.input}
                value={lesson.content}
                maxLength={500}
                placeholder="예) 수열의 귀납적 정의, 교재 54~61쪽"
                onChange={(event) => update({ content: event.target.value })}
              />
            </ToolsGroup>
            <div className={styles.table}>
              <div className={styles.cell} role="group" aria-label="출결">
                <h3 className={tools.label}>출결</h3>
                <div className={styles.cellRow}>
                  {['출석', '지각', '결석'].map((value) => (
                    <MobileChip
                      key={value}
                      on={lesson.attendance === value}
                      onClick={() => update({ attendance: lesson.attendance === value ? null : value })}
                    >
                      {value}
                    </MobileChip>
                  ))}
                </div>
              </div>
              <div className={styles.cell} role="group" aria-label="시험 점수">
                <div className={tools.head}>
                  <h3 className={tools.label}>시험 점수</h3>
                  <label className={styles.cellRow}>
                    <input
                      className={`${tools.input} ${styles.max}`}
                      inputMode="decimal"
                      autoComplete="off"
                      value={lesson.scoreMax}
                      placeholder="100"
                      aria-label="만점"
                      onChange={(event) => update({ scoreMax: digits(event.target.value) })}
                    />
                    <span className={tools.hint}>점 만점</span>
                  </label>
                </div>
                <label className={styles.cellRow}>
                  <input
                    className={`${tools.input} ${styles.score}`}
                    inputMode="decimal"
                    autoComplete="off"
                    value={lesson.score}
                    placeholder="85"
                    aria-label="시험 점수"
                    onChange={(event) => update({ score: digits(event.target.value) })}
                  />
                  점
                </label>
              </div>
              <div className={styles.cell} role="group" aria-label="과제">
                <h3 className={tools.label}>과제</h3>
                <div className={styles.cellRow}>
                  {(['완료', '미완료'] as const).map((value) => (
                    <MobileChip
                      key={value}
                      tone={value === '완료' ? 'success' : 'error'}
                      on={lesson.homework === value}
                      onClick={() => update({ homework: lesson.homework === value ? null : value })}
                    >
                      {value}
                    </MobileChip>
                  ))}
                </div>
              </div>
            </div>
          </ToolsPanel>
        ) : null}

        {panel === 'ATTENDANCE' ? (
          <ToolsPanel title="출결 문자" desc="받은 문자의 링크에서 출결 코드를 입력해 보세요." gap="lg">
            <div className={tools.box}>
              <p className={tools.boxTitle}>테스트 출결 코드</p>
              <p className={styles.code}>0000</p>
            </div>
          </ToolsPanel>
        ) : null}

        {panel === 'BROADCAST' ? (
          <ToolsPanel title="공지 종류" desc="고른 종류의 공지 문자가 예시 안내 사항으로 채워져 와요." gap="lg">
            <div className={kit.cardGrid} role="radiogroup" aria-label="공지 종류">
              {BROADCAST_NOTICE_TYPES.map((type) => (
                <MobileChoiceCard
                  key={type}
                  on={noticeType === type}
                  title={BROADCAST_NOTICE_LABEL[type]}
                  text={BROADCAST_NOTICE_HINT[type]}
                  onSelect={() => onNoticeType(type)}
                />
              ))}
            </div>
          </ToolsPanel>
        ) : null}
      </div>
    </ToolsScreen>
  )
}
