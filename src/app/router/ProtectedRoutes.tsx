import { Navigate, Outlet } from 'react-router'
import { useAuthStore } from '@/features/auth'

export const ProtectedRoutes = () => {
  const accessToken = useAuthStore((state) => state.accessToken)

  return accessToken ? <Outlet /> : <Navigate to="/login" replace />
}
