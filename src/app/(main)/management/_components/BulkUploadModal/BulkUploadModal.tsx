'use client'

import { useRef, useState } from 'react'
import Text from '@/components/common/Text'
import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'
import UploadCloudIcon from '@/assets/icons/icon-upload-cloud.svg'
import DownloadIcon from '@/assets/icons/icon-download.svg'
import CloseIcon from '@/assets/icons/icon-close.svg'
import XlsxIcon from '@/assets/icons/icon-xlsx.svg'
import { useIsPhone } from '@/hooks/useIsPhone'
import { MobileActions, MobileButton, MobileSheet } from '@/components/mobile/MobileUi'
import { MobileIconButton, MobileSmallButton } from '@/components/mobile/MobileKit'
import * as mobile from '../MobileManagement/MobileManagement.css'
import {
  fieldGroupStyle,
  stepStyle,
  stepHeaderStyle,
  stepNumberStyle,
  stepTitleStyle,
  stepDescStyle,
  dropzoneStyle,
  dropzoneActiveStyle,
  dropzoneTextStyle,
  dropzoneIconStyle,
  fileNameStyle,
  fileRowStyle,
  fileDeleteButtonStyle,
  fileIconBadgeStyle,
  actionsStyle,
} from './BulkUploadModal.css'

interface BulkUploadModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (file: File) => void
}

export default function BulkUploadModal({ isOpen, onClose, onConfirm }: BulkUploadModalProps) {
  const [file, setFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const isPhone = useIsPhone()

  const handleFile = (f: File) => setFile(f)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const f = e.dataTransfer.files[0]
    if (f) handleFile(f)
  }

  const handleClose = () => {
    setFile(null)
    onClose()
  }

  if (isPhone) {
    return (
      <MobileSheet
        open={isOpen}
        onClose={handleClose}
        label="일괄 등록"
        title="일괄 등록"
        footer={
          <MobileActions>
            <MobileButton tone="gray" onClick={handleClose}>
              취소
            </MobileButton>
            <MobileButton
              disabled={!file}
              onClick={() => {
                if (!file) return
                onConfirm(file)
                handleClose()
              }}
            >
              업로드
            </MobileButton>
          </MobileActions>
        }
      >
        <div className={mobile.step}>
          <h3 className={mobile.stepHead}>
            <span className={mobile.stepNumber}>1</span>양식 다운로드
          </h3>
          <MobileSmallButton
            tone="soft"
            full
            onClick={() => {
              const link = document.createElement('a')
              link.href = '/templates/student-template.xlsx'
              link.download = '학생_일괄등록_양식.xlsx'
              link.click()
            }}
          >
            <DownloadIcon width={16} height={16} />
            엑셀 양식 다운로드
          </MobileSmallButton>
        </div>
        <div className={mobile.step}>
          <h3 className={mobile.stepHead}>
            <span className={mobile.stepNumber}>2</span>학생 정보 작성
          </h3>
          <p className={mobile.stepText}>
            1열 학생명, 2열 학생 전화, 3열 학부모 전화, 4열 학교, 5열 학년 순으로 입력해주세요.
            전화번호는 010-1234-5678 또는 01012345678 형식 모두 가능해요.
          </p>
        </div>
        <div className={mobile.step}>
          <h3 className={mobile.stepHead}>
            <span className={mobile.stepNumber}>3</span>파일 업로드
          </h3>
          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,.xls"
            className={mobile.hiddenInput}
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) handleFile(f)
            }}
          />
          {file ? (
            <div className={mobile.fileRow}>
              <XlsxIcon width={24} height={24} />
              <span className={mobile.studentName}>{file.name}</span>
              <MobileIconButton
                icon="close"
                size={20}
                label="파일 지우기"
                onClick={() => {
                  setFile(null)
                  if (inputRef.current) inputRef.current.value = ''
                }}
              />
            </div>
          ) : (
            <button
              type="button"
              className={mobile.dropzone}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => inputRef.current?.click()}
            >
              <UploadCloudIcon width={24} height={24} />
              눌러서 엑셀 파일을 선택하세요
            </button>
          )}
        </div>
      </MobileSheet>
    )
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      size="md"
      footer={
        <div className={actionsStyle}>
          <Button variant="ghost" size="lg" fullWidth onClick={handleClose}>
            취소
          </Button>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            disabled={!file}
            onClick={() => {
              if (file) {
                onConfirm(file)
                handleClose()
              }
            }}
          >
            업로드
          </Button>
        </div>
      }
    >
      <div style={{ marginBottom: '36px' }}>
        <Text variant="headingLg" as="h2">
          일괄 등록
        </Text>
      </div>
      <div className={fieldGroupStyle}>
        {/* Step 1 */}
        <div className={stepStyle}>
          <div className={stepHeaderStyle}>
            <span className={stepNumberStyle}>1</span>
            <span className={stepTitleStyle}>양식 다운로드</span>
          </div>
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<DownloadIcon width={20} height={20} />}
            style={{ marginLeft: 32, alignSelf: 'flex-start' }}
            onClick={() => {
              const link = document.createElement('a')
              link.href = '/templates/student-template.xlsx'
              link.download = '학생_일괄등록_양식.xlsx'
              link.click()
            }}
          >
            엑셀 양식 다운로드
          </Button>
        </div>

        {/* Step 2 */}
        <div className={stepStyle}>
          <div className={stepHeaderStyle}>
            <span className={stepNumberStyle}>2</span>
            <span className={stepTitleStyle}>학생 정보 작성</span>
          </div>
          <span className={stepDescStyle}>
            1열 학생명, 2열 학생 전화, 3열 학부모 전화, 4열 학교, 5열 학년 순으로 입력해주세요.
            전화번호는 010-1234-5678 또는 01012345678 형식 모두 가능해요.
          </span>
        </div>

        {/* Step 3 */}
        <div className={stepStyle}>
          <div className={stepHeaderStyle}>
            <span className={stepNumberStyle}>3</span>
            <span className={stepTitleStyle}>파일 업로드</span>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,.xls"
            style={{ display: 'none' }}
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) handleFile(f)
            }}
          />
          {file ? (
            <div className={fileRowStyle}>
              <XlsxIcon width={24} height={24} />
              <span className={fileNameStyle}>{file.name}</span>
              <button
                className={fileDeleteButtonStyle}
                onClick={() => {
                  setFile(null)
                  if (inputRef.current) inputRef.current.value = ''
                }}
              >
                <CloseIcon width={20} height={20} />
              </button>
            </div>
          ) : (
            <div
              className={`${dropzoneStyle}${isDragging ? ` ${dropzoneActiveStyle}` : ''}`}
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => inputRef.current?.click()}
              style={{ cursor: 'pointer' }}
            >
              <span className={dropzoneIconStyle}>
                <UploadCloudIcon width={24} height={24} />
              </span>
              <span className={dropzoneTextStyle}>파일을 드래그하거나 클릭하여 선택하세요</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation()
                  inputRef.current?.click()
                }}
              >
                파일 열기
              </Button>
            </div>
          )}
        </div>
      </div>
    </Modal>
  )
}
