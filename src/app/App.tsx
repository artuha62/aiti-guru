import { Suspense } from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import { BrowserRouter, Route, Routes } from 'react-router'
import { GuestRoutes } from '@/app/router/GuestRoutes'
import { ProtectedRoutes } from '@/app/router/ProtectedRoutes'
import { CatalogPage } from '@/pages/catalog'
import { LoginPage } from '@/pages/login'
import { useAuthStore } from '@/features/auth'
import { setupInterceptors } from '@/shared/api/axios'
import { ErrorFallback } from '@/shared/ui/ErrorFallback'
import { Spinner } from '@/shared/ui/Spinner'
import { Toast, useToastStore } from '@/shared/ui/Toast'

setupInterceptors(useAuthStore.getState().clearAuth)

export const App = () => {
  const toast = useToastStore((state) => state.toast)
  const hide = useToastStore((state) => state.hide)

  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <BrowserRouter>
        <Suspense fallback={<Spinner />}>
          <Routes>
            <Route element={<GuestRoutes />}>
              <Route path="/login" element={<LoginPage />} />
            </Route>

            <Route element={<ProtectedRoutes />}>
              <Route path="/" element={<CatalogPage />} />
            </Route>
          </Routes>

          {toast && (
            <Toast message={toast.message} type={toast.type} onClose={hide} />
          )}
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  )
}
