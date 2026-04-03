import { create } from 'zustand'
import { ACCESS_TOKEN_KEY } from '@/shared/api/constants'

interface AuthStore {
  accessToken: string | null
  setAccessToken: (token: string, rememberMe: boolean) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthStore>()((set) => ({
  accessToken:
    sessionStorage.getItem(ACCESS_TOKEN_KEY) ??
    localStorage.getItem(ACCESS_TOKEN_KEY),

  setAccessToken: (token, rememberMe) => {
    localStorage.removeItem(ACCESS_TOKEN_KEY)
    sessionStorage.removeItem(ACCESS_TOKEN_KEY)

    if (rememberMe) {
      localStorage.setItem(ACCESS_TOKEN_KEY, token)
    } else {
      sessionStorage.setItem(ACCESS_TOKEN_KEY, token)
    }
    set({ accessToken: token })
  },

  clearAuth: () => {
    localStorage.removeItem(ACCESS_TOKEN_KEY)
    sessionStorage.removeItem(ACCESS_TOKEN_KEY)
    set({ accessToken: null })
  },
}))
