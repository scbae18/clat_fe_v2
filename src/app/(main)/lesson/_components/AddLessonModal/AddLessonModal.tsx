'use client'

import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import Text from '@/components/common/Text'
import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'
import { classService, type Class } from '@/services/class'
import { useIsPhone } from '@/hooks/useIsPhone'
import { MobileActions, MobileButton, MobileSheet } from '@/components/mobile/MobileUi'
import { MobileMeta, MobileOption } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import {
  headerStyle,
  classListStyle,
  classItemStyle,
  classItemSelectedStyle,
  classNameStyle,
  classMetaStyle,
  metaChipStyle,
  radioStyle,
  radioSelectedStyle,
  actionsStyle,
} from './AddLessonModal.css'

const DAY_NAMES = ['일', '월', '화', '수', '목', '금', '토']
const formatSchedule = (schedules: { day_of_week: number }[]) =>
  schedules.map((s) => DAY_NAMES[s.day_of_week]).join('·')

interface AddLessonModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (classId: number) => void
  selectedDate: Date
}

export default function AddLessonModal({
  isOpen,
  onClose,
  onConfirm,
  selectedDate,
}: AddLessonModalProps) {
  const isPhone = useIsPhone()
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [classes, setClasses] = useState<Class[]>([])

  useEffect(() => {
    if (!isOpen) return
    classService.getClasses({ status: 'active' })
      .then((res) => setClasses(res.data))
      .catch((err) => console.error('반 목록 조회 실패', err))
  }, [isOpen])

  const handleClose = () => {
    setSelectedId(null)
    onClose()
  }

  if (isPhone) {
    return (
      <MobileSheet
        open={isOpen}
        onClose={handleClose}
        label="다른 수업 추가"
        title="다른 수업 추가"
        aside={format(selectedDate, 'M월 d일 (E)', { locale: ko })}
        footer={
          <MobileActions>
            <MobileButton tone="gray" onClick={handleClose}>
              취소
            </MobileButton>
            <MobileButton
              disabled={selectedId === null}
              onClick={() => {
                if (selectedId === null) return
                onConfirm(selectedId)
                handleClose()
              }}
            >
              추가
            </MobileButton>
          </MobileActions>
        }
      >
        {classes.length === 0 ? (
          <p className={kit.empty}>추가할 수 있는 반이 없어요.</p>
        ) : (
          <div className={kit.optionList} role="radiogroup" aria-label="반 선택">
            {classes.map((cls) => (
              <MobileOption key={cls.id} on={selectedId === cls.id} name={cls.name} onSelect={() => setSelectedId(cls.id)}>
                <MobileMeta
                  items={[cls.academy_name, cls.schedules.map((s) => DAY_NAMES[s.day_of_week]).join(', ')]}
                />
              </MobileOption>
            ))}
          </div>
        )}
      </MobileSheet>
    )
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      size="panel"
      footer={
        <div className={actionsStyle}>
          <Button variant="ghost" size="form" fullWidth onClick={handleClose}>
            취소
          </Button>
          <Button
            variant="primary"
            size="form"
            fullWidth
            disabled={selectedId === null}
            onClick={() => {
              if (selectedId !== null) {
                onConfirm(selectedId)
                handleClose()
              }
            }}
          >
            추가
          </Button>
        </div>
      }
    >
      <div className={headerStyle}>
        <Text variant="headingLg">다른 수업 추가</Text>
        <Text variant="bodyMd" color="gray500">
          {format(selectedDate, 'M월 d일(E)', { locale: ko })}
        </Text>
      </div>
      <div className={classListStyle}>
        {classes.map((cls) => {
          const isSelected = selectedId === cls.id
          return (
            <button
              key={cls.id}
              type="button"
              className={`${classItemStyle}${isSelected ? ` ${classItemSelectedStyle}` : ''}`}
              aria-pressed={isSelected}
              onClick={() => setSelectedId(cls.id)}
            >
              <span className={`${radioStyle}${isSelected ? ` ${radioSelectedStyle}` : ''}`} />
              <span className={classNameStyle}>{cls.name}</span>
              <span className={classMetaStyle}>
                <span className={metaChipStyle}>{cls.academy_name}</span>
                <span className={metaChipStyle}>{formatSchedule(cls.schedules)}</span>
              </span>
            </button>
          )
        })}
      </div>
    </Modal>
  )
}