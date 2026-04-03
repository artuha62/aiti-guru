import { useNavigate } from 'react-router'
import { useMutation } from '@tanstack/react-query'
import { loginRequest } from '@/features/auth/api/auth'
import type { LoginPayload } from '@/features/auth/model/types'
import { useAuthStore } from '@/features/auth/store/useAuthStore'

export const useLogin = (rememberMe: boolean) => {
  const setAccessToken = useAuthStore((state) => state.setAccessToken)
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: LoginPayload) => loginRequest(data),
    onSuccess: (data) => {
      setAccessToken(data.accessToken, rememberMe)
      navigate('/', { replace: true })
    },
  })
}
