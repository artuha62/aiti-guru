import { Navigate, Outlet } from 'react-router'
import { useAuthStore } from '@/features/auth'

export const GuestRoutes = () => {
  const accessToken = useAuthStore((state) => state.accessToken)

  return accessToken ? <Navigate to="/" replace /> : <Outlet />
}
