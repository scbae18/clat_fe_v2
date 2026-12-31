import { create } from 'zustand'

const STORAGE_KEY = 'sidebar-collapsed'

interface UiStore {
  sidebarCollapsed: boolean
  sidebarHydrated: boolean
  hydrateSidebar: () => void
  setSidebarCollapsed: (collapsed: boolean) => void
  toggleSidebar: () => void
  profileMenuOpen: boolean
  setProfileMenuOpen: (open: boolean) => void
  /** 같은 주소 안에서 연 모바일 하위 화면. 하단 탭과 도움말 버튼을 숨긴다. */
  mobileSubScreen: boolean
  setMobileSubScreen: (open: boolean) => void
  /** 떠 있는 버튼 없이 AI 조교를 여는 신호 */
  helpChatSignal: number
  openHelpChat: () => void
}

export const useUiStore = create<UiStore>((set, get) => ({
  sidebarCollapsed: false,
  sidebarHydrated: false,
  hydrateSidebar: () => {
    if (typeof window === 'undefined') return
    const stored = window.localStorage.getItem(STORAGE_KEY)
    set({
      sidebarCollapsed: stored === '1',
      sidebarHydrated: true,
    })
  },
  setSidebarCollapsed: (collapsed) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, collapsed ? '1' : '0')
    }
    set({ sidebarCollapsed: collapsed })
  },
  toggleSidebar: () => {
    get().setSidebarCollapsed(!get().sidebarCollapsed)
  },
  profileMenuOpen: false,
  setProfileMenuOpen: (open) => set({ profileMenuOpen: open }),
  mobileSubScreen: false,
  setMobileSubScreen: (open) => set({ mobileSubScreen: open }),
  helpChatSignal: 0,
  openHelpChat: () => set((state) => ({ helpChatSignal: state.helpChatSignal + 1 })),
}))
