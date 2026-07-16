import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '@/contexts/AuthContext'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { AdminLayout } from '@/layouts/AdminLayout'
import { Skeleton } from '@/components/ui/Skeleton'

const PublicDashboardPage = lazy(() => import('@/pages/public/PublicDashboardPage'))
const LoginPage = lazy(() => import('@/pages/admin/LoginPage'))
const AdminDashboardPage = lazy(() => import('@/pages/admin/AdminDashboardPage'))
const FoldersPage = lazy(() => import('@/pages/admin/FoldersPage'))
const QrCodePage = lazy(() => import('@/pages/admin/QrCodePage'))

function PageLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center p-6">
      <div className="w-full max-w-md space-y-3">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<PublicDashboardPage />} />
              <Route path="/dashboard" element={<PublicDashboardPage />} />

              <Route path="/admin/login" element={<LoginPage />} />

              <Route element={<ProtectedRoute />}>
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboardPage />} />
                  <Route path="folders" element={<FoldersPage />} />
                  <Route path="links" element={<Navigate to="/admin/folders" replace />} />
                  <Route path="qr-code" element={<QrCodePage />} />
                </Route>
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  )
}
