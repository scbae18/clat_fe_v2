'use client'

import Button from '@/components/common/Button'
import SaveIcon from '@/assets/icons/icon-save.svg'
import * as styles from './aiSettings.css'
import * as tools from '@/app/(main)/tools/lessonTools.css'
import { useAiSettingsForm } from './_hooks/useAiSettingsForm'
import { UnsavedChangesGuard } from '@/components/common/UnsavedChangesGuard'
import { AiModeSection } from './_components/AiModeSection'
import { AiToneSection } from './_components/AiToneSection'
import { AiCriteriaSection } from './_components/AiCriteriaSection'
import { AiMiscSection } from './_components/AiMiscSection'
import { LessonToolsHeader } from '@/app/(main)/tools/_components/LessonToolsHeader'
import { useIsPhone } from '@/hooks/useIsPhone'
import MobileAiSettings from './_components/MobileAiSettings'
import { lead } from '@/app/(main)/tools/lessonTools.css'

export default function AiSettingsPage() {
  const form = useAiSettingsForm()
  const locked = form.settings.feedback_mode === 'MANUAL'
  const isPhone = useIsPhone()

  if (isPhone == null) return null
  if (isPhone) {
    return (
      <UnsavedChangesGuard
        dirty={!form.loading && form.dirty}
        mobileDialog
        title="저장하지 않은 변경이 있어요"
        description="저장하지 않고 나가면 바꾼 내용이 사라져요."
        confirmLabel="나가기"
        cancelLabel="계속 편집하기"
      >
        <MobileAiSettings form={form} />
      </UnsavedChangesGuard>
    )
  }

  return (
    <>
      <UnsavedChangesGuard
        dirty={!form.loading && form.dirty}
        appearance="ai-leave"
        title="저장하지 않은 변경이 있어요"
        description="저장하지 않고 나가면 바꾼 내용이 사라져요."
      />
      <div className={styles.pageRoot}>
        <LessonToolsHeader
          action={
            form.loading ? null : (
              <>
                {form.dirty ? (
                  <span className={tools.unsaved}>
                    <span className={tools.unsavedDot} aria-hidden="true" />
                    저장하지 않은 변경이 있어요
                  </span>
                ) : null}
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  leftIcon={<SaveIcon width={20} height={20} />}
                  onClick={() => void form.onSave()}
                  disabled={!form.dirty || form.saving}
                  data-tour="ai-save"
                >
                  {form.saving ? '저장 중...' : '저장'}
                </Button>
              </>
            )
          }
        />
        <p className={lead}>
          AI가 써 주는 학생별 피드백의 방식과 말투를 정해요. 모든 반에 똑같이 적용돼요.
        </p>
        {form.loading ? null : (
          <div className={styles.cardStack}>
            <AiModeSection settings={form.settings} onUpdate={form.updateSetting} />
            <AiToneSection
              settings={form.settings}
              selectedPreset={form.selectedPreset}
              preview={form.preview}
              disabled={locked}
              onUpdate={form.updateSetting}
            />
            <AiCriteriaSection
              settings={form.settings}
              disabled={locked}
              includeWarning={form.includeWarning}
              onUpdate={form.updateSetting}
            />
            <AiMiscSection
              settings={form.settings}
              disabled={locked}
              onUpdate={form.updateSetting}
            />
          </div>
        )}
      </div>
    </>
  )
}
