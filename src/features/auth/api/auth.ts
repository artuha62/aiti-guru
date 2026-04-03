import type { LoginPayload, LoginResponse } from '@/features/auth/model/types'
import { api } from '@/shared/api/axios'

export const loginRequest = async (
  data: LoginPayload
): Promise<LoginResponse> => {
  const response = await api.post('/auth/login', data)
  return response.data
}
