import type { TemplateItem } from '@/app/(main)/template/_types/template'

export const INITIAL_COMMON_ITEMS: TemplateItem[] = [
  {
    id: 'c-1',
    label: '오늘 학습 내용',
    isActive: true,
    isInMessage: true,
    sendToParent: true,
    sendToStudent: true,
    category: 'common',
    itemType: 'inline',
  },
]

export const INITIAL_INDIVIDUAL_ITEMS: TemplateItem[] = [
  {
    id: 'i-1',
    label: '시험 점수',
    isActive: true,
    isInMessage: true,
    sendToParent: true,
    sendToStudent: true,
    category: 'individual',
    itemType: 'number',
  },
]
