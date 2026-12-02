'use client'

import Button from '@/components/common/Button'
import SaveIcon from '@/assets/icons/icon-save.svg'
import * as styles from './aiSettings.css'
import { useAiSettingsForm } from './_hooks/useAiSettingsForm'
import { UnsavedChangesGuard } from '@/components/common/UnsavedChangesGuard'
import { AiModeSection } from './_components/AiModeSection'
import { AiToneSection } from './_components/AiToneSection'
import { AiCriteriaSection } from './_components/AiCriteriaSection'
import { AiMiscSection } from './_components/AiMiscSection'
import { LessonToolsHeader } from '@/app/(main)/tools/_components/LessonToolsHeader'
import { lead } from '@/app/(main)/tools/lessonTools.css'

export default function AiSettingsPage() {
  const form = useAiSettingsForm()

  return (
    <>
      <UnsavedChangesGuard dirty={!form.loading && form.dirty} />
      <div className={styles.pageRoot}>
        <LessonToolsHeader
          action={
            form.loading ? null : (
              <Button
                type="button"
                variant="primary"
                size="sm"
                leftIcon={<SaveIcon width={20} height={20} />}
                className={styles.saveButton}
                onClick={() => void form.onSave()}
                disabled={form.saving}
                data-tour="ai-save"
              >
                {form.saving ? '저장 중...' : '저장'}
              </Button>
            )
          }
        />
        <p className={lead}>
          AI가 써 주는 학생별 피드백의 방식과 말투를 정해요. 모든 반에 똑같이 적용돼요.
        </p>
        {form.loading ? null : (
          <>
            <div className={styles.cardStack}>
              <AiModeSection settings={form.settings} onUpdate={form.updateSetting} />
              <div className={form.settings.feedback_mode === 'MANUAL' ? styles.sectionDisabled : undefined}>
                <AiToneSection
                  settings={form.settings}
                  selectedPreset={form.selectedPreset}
                  sampleFeedback={form.sampleFeedback}
                  analyzing={form.analyzing}
                  onUpdate={form.updateSetting}
                  onAnalyzeTone={() => void form.onAnalyzeTone()}
                />
              </div>
              <AiCriteriaSection
                settings={form.settings}
                onUpdate={form.updateSetting}
                lengthLocked={form.settings.feedback_mode === 'MANUAL'}
              />
              <AiMiscSection settings={form.settings} onUpdate={form.updateSetting} />
            </div>
          </>
        )}
      </div>
    </>
  )
}
