'use client'

import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
  type Modifier,
} from '@dnd-kit/core'
import { SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { MobileIcon, ProfileAvatarButton } from '@/components/mobile/MobileUi'
import { MobileAppBar, MobileToggle } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import { useRequestLeave } from '@/components/common/UnsavedChangesGuard'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import * as send from '@/app/(main)/lesson/[id]/_components/MobileAlimtalk/MobileAlimtalk.css'
import * as styles from './MobileTools.css'

const NAV = [
  { href: '/template', label: '템플릿', icon: 'tools-template' },
  { href: '/ai', label: 'AI 조교', icon: 'tools-ai' },
  { href: '/tools/greeting', label: '인사말', icon: 'tools-greeting' },
  { href: '/tools/dashboard', label: '대시보드', icon: 'tools-dashboard' },
  { href: '/alimtalk/test', label: '테스트', icon: 'tools-test' },
]

/** 템플릿 목록에서 연 화면이면 기록을 되돌려 같은 목록이 쌓이지 않게 한다. */
let openedFromList: string | null = null

export function useOpenFromList() {
  const router = useRouter()
  return (href: string) => {
    openedFromList = href
    router.push(href)
  }
}

export function useBackToList() {
  const requestLeave = useRequestLeave()
  return () => {
    const fromList = openedFromList != null && openedFromList === window.location.pathname
    requestLeave(fromList && window.history.length > 1 ? 'back' : '/template')
  }
}

export function useTourAnchor() {
  const tour = useTutorial()
  return tour.screenAnchor ?? (tour.status === 'in_progress' && !tour.hidden ? tour.anchor : null)
}

function ToolsNav() {
  const router = useRouter()
  const open = useOpenFromList()
  useEffect(() => {
    openedFromList = null
  }, [])
  return (
    <nav className={styles.nav} aria-label="수업 도구 메뉴">
      <button type="button" className={styles.navBack} aria-label="홈으로 돌아가기" onClick={() => router.push('/home')}>
        <MobileIcon name="bar-back" size={22} />
      </button>
      <div className={styles.navPill}>
        {NAV.map((item) => {
          const active = item.href === '/template'
          return (
            <button
              key={item.href}
              type="button"
              className={styles.navItem}
              aria-current={active ? 'page' : undefined}
              onClick={() => (active ? window.scrollTo({ top: 0, behavior: 'smooth' }) : open(item.href))}
            >
              <span className={styles.navIcon}>
                <MobileIcon name={item.icon} size={22} />
              </span>
              {item.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export function ToolsScreen({
  title,
  home = false,
  onBack,
  actions,
  children,
}: {
  title: ReactNode
  /** 템플릿 목록. 뒤로 가기 대신 하단 메뉴를 둔다. */
  home?: boolean
  onBack?: () => void
  actions?: ReactNode
  children?: ReactNode
}) {
  const back = useBackToList()
  const touring = useTourAnchor() != null
  return (
    <div className={`${kit.page} ${styles.screen}`}>
      <MobileAppBar title={title} onBack={home ? undefined : (onBack ?? back)}>
        <ProfileAvatarButton tone="brand" />
      </MobileAppBar>
      <div className={styles.body} data-touring={touring || undefined}>
        {children}
      </div>
      {home ? <ToolsNav /> : null}
      {actions ? (
        <>
          <div className={styles.fade} data-fade aria-hidden />
          <div className={styles.actions}>{actions}</div>
        </>
      ) : null}
    </div>
  )
}

export function ToolsTabs<T extends string>({
  label,
  value,
  items,
  onChange,
}: {
  label: string
  value: T
  items: Array<{ id: T; label: string }>
  onChange: (id: T) => void
}) {
  return (
    <div className={styles.tabs} role="tablist" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          className={styles.tab}
          aria-selected={item.id === value}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

export function ToolsLead({ children }: { children: string }) {
  return <p className={styles.lead}>{children}</p>
}

export function ToolsPanel({
  title,
  hint,
  desc,
  small = false,
  gap,
  locked = false,
  tour,
  children,
}: {
  title?: ReactNode
  hint?: string
  desc?: string
  small?: boolean
  gap?: 'md' | 'lg'
  locked?: boolean
  tour?: string
  children?: ReactNode
}) {
  const heading = title ? (
    <h2 className={styles.heading} data-size={small ? 'sm' : undefined}>
      {title}
    </h2>
  ) : null
  return (
    <section className={styles.panel} data-gap={gap} data-locked={locked} aria-disabled={locked || undefined} data-tour={tour}>
      {desc ? (
        <div className={styles.headCopy}>
          {heading}
          <p className={styles.desc}>{desc}</p>
        </div>
      ) : hint ? (
        <div className={styles.head}>
          {heading}
          <span className={styles.hint}>{hint}</span>
        </div>
      ) : (
        heading
      )}
      {children}
    </section>
  )
}

export function ToolsGroup({
  label,
  hint,
  htmlFor,
  tour,
  children,
}: {
  label: string
  hint?: string
  htmlFor?: string
  tour?: string
  children: ReactNode
}) {
  const text = htmlFor ? (
    <label className={styles.label} htmlFor={htmlFor}>
      {label}
    </label>
  ) : (
    <h3 className={styles.label}>{label}</h3>
  )
  return (
    <div className={styles.group} data-tour={tour}>
      {hint ? (
        <div className={styles.head}>
          {text}
          <span className={styles.hint}>{hint}</span>
        </div>
      ) : (
        text
      )}
      {children}
    </div>
  )
}

export function ToolsToggle({
  on,
  label,
  disabled,
  onChange,
}: {
  on: boolean
  label: string
  disabled?: boolean
  onChange: () => void
}) {
  return <MobileToggle on={on} label={label} disabled={disabled} onChange={onChange} />
}

export function ToolsTemplateLink({ muted = false, children }: { muted?: boolean; children: string }) {
  return (
    <div className={styles.inset}>
      <div className={styles.info} data-muted={muted}>
        <p>{children}</p>
        <Link href="/template" className={styles.infoLink}>
          수업 템플릿 보기
          <MobileIcon name="chevron-right-brand" size={16} />
        </Link>
      </div>
    </div>
  )
}

const verticalOnly: Modifier = ({ transform }) => ({ ...transform, x: 0 })

export function ToolsSortable({
  ids,
  onDragEnd,
  children,
}: {
  ids: string[]
  onDragEnd: (event: DragEndEvent) => void
  children: ReactNode
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )
  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} modifiers={[verticalOnly]} onDragEnd={onDragEnd}>
      <SortableContext items={ids} strategy={verticalListSortingStrategy}>
        <div className={styles.stack}>{children}</div>
      </SortableContext>
    </DndContext>
  )
}

export function ToolsSortItem({
  id,
  name,
  disabled = false,
  className,
  children,
}: {
  id: string
  name: string
  disabled?: boolean
  className?: string
  children: (grip: ReactNode) => ReactNode
}) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled,
  })
  const nodeRef = useRef<HTMLDivElement | null>(null)
  const moved = CSS.Translate.toString(transform) ?? ''

  useLayoutEffect(() => {
    const node = nodeRef.current
    if (!node) return
    node.style.transform = moved
    node.style.transition = transition ?? ''
  }, [moved, transition])

  return (
    <div
      ref={(node) => {
        nodeRef.current = node
        setNodeRef(node)
      }}
      className={className ? `${styles.item} ${className}` : styles.item}
      data-dragging={isDragging}
    >
      {children(
        <button
          ref={setActivatorNodeRef}
          type="button"
          className={styles.grip}
          disabled={disabled}
          {...attributes}
          {...listeners}
          aria-label={`${name} 순서 바꾸기`}
        >
          <MobileIcon name="grip" size={16} />
        </button>,
      )}
    </div>
  )
}

export function ToolsKakao({
  sender = '클랫 수업 알림',
  fill = false,
  tour,
  children,
}: {
  sender?: string
  fill?: boolean
  tour?: string
  children: ReactNode
}) {
  return (
    <div className={styles.kakao} data-fill={fill}>
      <div className={send.sender}>
        <img src="/mobile/kakao-icon.png" alt="" width={36} height={36} className={send.logo} />
        {sender}
      </div>
      <div className={send.bubble} data-tour={tour}>
        <div className={styles.arrive}>알림톡 도착</div>
        <div className={styles.bubbleBody}>{children}</div>
      </div>
    </div>
  )
}
