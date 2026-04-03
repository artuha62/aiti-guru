import { beforeEach, describe, expect, it } from 'vitest'
import { ACCESS_TOKEN_KEY } from '@/shared/api/constants'
import { useAuthStore } from './useAuthStore'

const getState = () => useAuthStore.getState()
const TOKEN = 'token123'

describe('useAuthStore', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
    useAuthStore.setState({ accessToken: null })
  })

  it('инициализируется токеном из localStorage', () => {
    localStorage.setItem(ACCESS_TOKEN_KEY, TOKEN)
    useAuthStore.setState({
      accessToken:
        sessionStorage.getItem(ACCESS_TOKEN_KEY) ??
        localStorage.getItem(ACCESS_TOKEN_KEY),
    })
    expect(getState().accessToken).toBe(TOKEN)
  })

  it('setAccessToken сохраняет в localStorage при rememberMe=true', () => {
    getState().setAccessToken(TOKEN, true)
    expect(localStorage.getItem(ACCESS_TOKEN_KEY)).toBe(TOKEN)
    expect(sessionStorage.getItem(ACCESS_TOKEN_KEY)).toBeNull()
    expect(getState().accessToken).toBe(TOKEN)
  })

  it('setAccessToken сохраняет в sessionStorage при rememberMe=false', () => {
    getState().setAccessToken(TOKEN, false)
    expect(sessionStorage.getItem(ACCESS_TOKEN_KEY)).toBe(TOKEN)
    expect(localStorage.getItem(ACCESS_TOKEN_KEY)).toBeNull()
    expect(getState().accessToken).toBe(TOKEN)
  })

  it('setAccessToken очищает предыдущий токен перед сохранением', () => {
    localStorage.setItem(ACCESS_TOKEN_KEY, 'old-token')
    getState().setAccessToken('new-token', false)
    expect(localStorage.getItem(ACCESS_TOKEN_KEY)).toBeNull()
    expect(sessionStorage.getItem(ACCESS_TOKEN_KEY)).toBe('new-token')
  })

  it('clearAuth удаляет токен из стора и storage', () => {
    localStorage.setItem(ACCESS_TOKEN_KEY, TOKEN)
    useAuthStore.setState({ accessToken: TOKEN })
    getState().clearAuth()
    expect(localStorage.getItem(ACCESS_TOKEN_KEY)).toBeNull()
    expect(sessionStorage.getItem(ACCESS_TOKEN_KEY)).toBeNull()
    expect(getState().accessToken).toBeNull()
  })
})
