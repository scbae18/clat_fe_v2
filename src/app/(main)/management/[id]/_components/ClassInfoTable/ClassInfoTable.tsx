import EditIcon from '@/assets/icons/icon-edit.svg'
import Dropdown from '@/components/common/Dropdown'
import {
  infoGridStyle,
  tableWrapStyle,
  tableWrapMenuStyle,
  tableStyle,
  thStyle,
  tdValueStyle,
  tdEditStyle,
  tdEditMenuStyle,
  valueLineStyle,
  valueTextStyle,
  pencilButtonStyle,
  cellInputStyle,
  templateTriggerStyle,
  templatePlaceholderStyle,
  dayGroupStyle,
  dayButtonRecipe,
} from './ClassInfoTable.css'

const DAY_NAMES = ['일', '월', '화', '수', '목', '금', '토']
const DAY_OPTIONS = [
  { label: '월', value: 1 },
  { label: '화', value: 2 },
  { label: '수', value: 3 },
  { label: '목', value: 4 },
  { label: '금', value: 5 },
  { label: '토', value: 6 },
  { label: '일', value: 0 },
]

export type ClassInfoField = 'name' | 'academy' | 'days' | 'template'

export interface ClassTemplateOption {
  id: number
  name: string
}

interface ClassInfoTableProps {
  name: string
  academyName: string
  dayOfWeek: number[]
  defaultTemplateId: number | null
  templates: ClassTemplateOption[]
  editing: boolean
  activeField: ClassInfoField | null
  onEditField: (field: ClassInfoField) => void
  onChangeName: (value: string) => void
  onChangeAcademy: (value: string) => void
  onChangeTemplate: (templateId: number | null) => void
  onToggleDay: (day: number) => void
}

function formatDays(days: number[]) {
  return [...days]
    .sort((a, b) => a - b)
    .map((day) => DAY_NAMES[day])
    .filter(Boolean)
    .join('·')
}

function DisplayValue({
  label,
  value,
  editing,
  field,
  onEditField,
}: {
  label: string
  value: string
  editing: boolean
  field: ClassInfoField
  onEditField: (field: ClassInfoField) => void
}) {
  const shown = value.trim() ? value : '-'
  return (
    <td className={tdValueStyle}>
      <span className={valueLineStyle}>
        <span className={valueTextStyle} title={shown}>
          {shown}
        </span>
        {editing ? (
          <button
            type="button"
            className={pencilButtonStyle}
            aria-label={`${label} 수정`}
            onClick={() => onEditField(field)}
          >
            <EditIcon width={16} height={16} />
          </button>
        ) : null}
      </span>
    </td>
  )
}

function templateLabel(templateId: number | null, templates: ClassTemplateOption[]) {
  if (templateId == null) return ''
  return templates.find((template) => template.id === templateId)?.name ?? '삭제된 템플릿'
}

export default function ClassInfoTable({
  name,
  academyName,
  dayOfWeek,
  defaultTemplateId,
  templates,
  editing,
  activeField,
  onEditField,
  onChangeName,
  onChangeAcademy,
  onChangeTemplate,
  onToggleDay,
}: ClassInfoTableProps) {
  const dayLabel = formatDays(dayOfWeek)
  const selectedTemplate = templateLabel(defaultTemplateId, templates)
  const templateMissing =
    defaultTemplateId != null && !templates.some((template) => template.id === defaultTemplateId)

  return (
    <div className={infoGridStyle}>
      <div className={tableWrapStyle}>
        <table className={tableStyle}>
          <colgroup>
            <col style={{ width: '116px' }} />
            <col />
          </colgroup>
          <tbody>
            <tr>
              <th className={thStyle}>반 이름</th>
              {activeField === 'name' ? (
                <td className={tdEditStyle}>
                  <input
                    className={cellInputStyle}
                    value={name}
                    autoFocus
                    aria-label="반 이름"
                    onChange={(event) => onChangeName(event.target.value)}
                  />
                </td>
              ) : (
                <DisplayValue
                  label="반 이름"
                  value={name}
                  editing={editing}
                  field="name"
                  onEditField={onEditField}
                />
              )}
            </tr>
            <tr>
              <th className={thStyle}>학원명</th>
              {activeField === 'academy' ? (
                <td className={tdEditStyle}>
                  <input
                    className={cellInputStyle}
                    value={academyName}
                    autoFocus
                    aria-label="학원명"
                    onChange={(event) => onChangeAcademy(event.target.value)}
                  />
                </td>
              ) : (
                <DisplayValue
                  label="학원명"
                  value={academyName}
                  editing={editing}
                  field="academy"
                  onEditField={onEditField}
                />
              )}
            </tr>
          </tbody>
        </table>
      </div>
      <div className={activeField === 'template' ? tableWrapMenuStyle : tableWrapStyle}>
        <table className={tableStyle}>
          <colgroup>
            <col style={{ width: '116px' }} />
            <col />
          </colgroup>
          <tbody>
            <tr>
              <th className={thStyle}>수업 요일</th>
              {activeField === 'days' ? (
                <td className={tdEditStyle}>
                  <div className={dayGroupStyle} role="group" aria-label="수업 요일">
                    {DAY_OPTIONS.map((day) => (
                      <button
                        key={day.value}
                        type="button"
                        className={dayButtonRecipe({ selected: dayOfWeek.includes(day.value) })}
                        aria-pressed={dayOfWeek.includes(day.value)}
                        onClick={() => onToggleDay(day.value)}
                      >
                        {day.label}
                      </button>
                    ))}
                  </div>
                </td>
              ) : (
                <DisplayValue
                  label="수업 요일"
                  value={dayLabel}
                  editing={editing}
                  field="days"
                  onEditField={onEditField}
                />
              )}
            </tr>
            <tr>
              <th className={thStyle}>기본 템플릿</th>
              {activeField === 'template' ? (
                <td className={tdEditMenuStyle}>
                  <Dropdown
                    fullWidth
                    ariaLabel="기본 템플릿"
                    placeholder="선택 안 함"
                    triggerClassName={`${templateTriggerStyle}${
                      defaultTemplateId == null ? ` ${templatePlaceholderStyle}` : ''
                    }`}
                    value={defaultTemplateId == null ? '' : String(defaultTemplateId)}
                    onChange={(value) => onChangeTemplate(value ? Number(value) : null)}
                    options={[
                      { label: '선택 안 함', value: '' },
                      ...(templateMissing
                        ? [{ label: '삭제된 템플릿', value: String(defaultTemplateId) }]
                        : []),
                      ...templates.map((template) => ({
                        label: template.name,
                        value: String(template.id),
                      })),
                    ]}
                  />
                </td>
              ) : (
                <DisplayValue
                  label="기본 템플릿"
                  value={selectedTemplate}
                  editing={editing}
                  field="template"
                  onEditField={onEditField}
                />
              )}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
