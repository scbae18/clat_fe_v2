import { create } from 'zustand'

export const FIRST_RUN_NOTICE_ORDER = ['whatsNew', 'grant', 'pastDue', 'benefit'] as const

export type FirstRunNoticeId = (typeof FIRST_RUN_NOTICE_ORDER)[number]

type FlagMap = Record<FirstRunNoticeId, boolean>

const emptyFlags = (): FlagMap => ({
  whatsNew: false,
  grant: false,
  pastDue: false,
  benefit: false,
})

interface FirstRunNoticeStore {
  ready: FlagMap
  open: FlagMap
  markReady: (id: FirstRunNoticeId) => void
  setOpen: (id: FirstRunNoticeId, open: boolean) => void
  reset: () => void
}

export const useFirstRunNoticeStore = create<FirstRunNoticeStore>((set) => ({
  ready: emptyFlags(),
  open: emptyFlags(),
  markReady: (id) =>
    set((state) => (state.ready[id] ? state : { ready: { ...state.ready, [id]: true } })),
  setOpen: (id, open) =>
    set((state) => (state.open[id] === open ? state : { open: { ...state.open, [id]: open } })),
  reset: () => set({ ready: emptyFlags(), open: emptyFlags() }),
}))

export function canOpenFirstRunNotice(
  id: FirstRunNoticeId,
  input: {
    hasUser: boolean
    holdWhatsNew: boolean
    authGateOpen: boolean
    ready: FlagMap
    open: FlagMap
  },
): boolean {
  if (!input.hasUser || input.holdWhatsNew || input.authGateOpen) return false
  for (const prev of FIRST_RUN_NOTICE_ORDER) {
    if (prev === id) return true
    if (!input.ready[prev] || input.open[prev]) return false
  }
  return false
}

export function firstRunNoticesBlockScreenTour(input: {
  hasUser: boolean
  holdWhatsNew: boolean
  authGateOpen: boolean
  ready: FlagMap
  open: FlagMap
}): boolean {
  if (!input.hasUser) return true
  if (input.holdWhatsNew || input.authGateOpen) return true
  return FIRST_RUN_NOTICE_ORDER.some((id) => !input.ready[id] || input.open[id])
}
