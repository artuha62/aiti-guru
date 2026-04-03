import axios from 'axios'
import { ACCESS_TOKEN_KEY } from '@/shared/api/constants'

export const api = axios.create({
  baseURL: 'https://dummyjson.com',
  headers: { 'Content-Type': 'application/json' },
})
export const setupInterceptors = (clearAuth: () => void) => {
  api.interceptors.request.use((config) => {
    const token =
      sessionStorage.getItem(ACCESS_TOKEN_KEY) ??
      localStorage.getItem(ACCESS_TOKEN_KEY)

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  })

  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        clearAuth()
        window.location.href = '/login'
      }

      return Promise.reject(error)
    }
  )
}
