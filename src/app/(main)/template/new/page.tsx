'use client'

import { useRouter } from 'next/navigation'
import Text from '@/components/common/Text'
import Button from '@/components/common/Button'
import ArrowLeftIcon from '@/assets/icons/icon-arrow-left.svg'
import SaveIcon from '@/assets/icons/icon-save.svg'
import { useIsPhone } from '@/hooks/useIsPhone'
import MobileTemplateEditor from '../_components/MobileTemplate/MobileTemplateEditor'
import TemplateEditorPanels, { ATTENDANCE_DISPLAY } from '../_components/TemplateEditorPanels/TemplateEditorPanels'
import {
  editorPageStyle,
  formHeaderStyle,
  formHeaderLeftStyle,
  formBackButtonStyle,
} from '../template-form.css'
import useTemplateEditor from '@/hooks/useTemplateEditor'

export default function TemplateNewPage() {
  const router = useRouter()
  const editor = useTemplateEditor()
  const isPhone = useIsPhone()

  if (isPhone == null) return null
  if (isPhone) {
    return (
      <MobileTemplateEditor
        title="수업 템플릿 생성"
        editor={editor}
        individualItems={[ATTENDANCE_DISPLAY, ...editor.individualItems]}
        onSave={() => void editor.handleSave()}
      />
    )
  }

  return (
    <div className={editorPageStyle}>
      <div className={formHeaderStyle}>
        <div className={formHeaderLeftStyle}>
          <button className={formBackButtonStyle} onClick={() => router.push('/template')}>
            <ArrowLeftIcon width={24} height={24} />
          </button>
          <Text variant="display" as="h1">
            수업 템플릿 생성
          </Text>
        </div>
        <Button
          variant="primary"
          size="sm"
          leftIcon={<SaveIcon width={20} height={20} />}
          onClick={editor.handleSave}
          disabled={editor.isSaving}
        >
          {editor.isSaving ? '저장 중...' : '저장'}
        </Button>
      </div>
      <TemplateEditorPanels editor={editor} />
    </div>
  )
}
