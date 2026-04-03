import { create } from 'zustand'

interface Toast {
  message: string
  type: 'success' | 'error'
}

interface ToastStore {
  toast: Toast | null
  show: (message: string, type: Toast['type']) => void
  hide: () => void
}

export const useToastStore = create<ToastStore>((set) => ({
  toast: null,
  show: (message, type) => set({ toast: { message, type } }),
  hide: () => set({ toast: null }),
}))
