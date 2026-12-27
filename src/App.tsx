import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { AppLayout } from './orders/AppLayout'
import { LandingPage } from './pages/LandingPage'
import { NoticePage } from './pages/NoticePage'

const AuthPage = lazy(() => import('./auth/AuthPage'))
const UserOrdersPage = lazy(() => import('./orders/UserOrdersPage'))
const NewOrderPage = lazy(() => import('./orders/NewOrderPage'))
const UserOrderPage = lazy(() => import('./orders/UserOrderPage'))
const AdminOrdersPage = lazy(() => import('./orders/AdminOrdersPage'))
const AdminOrderPage = lazy(() => import('./orders/AdminOrderPage'))

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/masuk" element={<Suspense><AuthPage key="masuk" mode="masuk" /></Suspense>} />
        <Route path="/daftar" element={<Suspense><AuthPage key="daftar" mode="daftar" /></Suspense>} />
        {/* TODO: periksa akun dan peran di server sebelum halaman ini memuat data sungguhan (docs/keputusan/0002). */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<UserOrdersPage />} />
          <Route path="/dashboard/baru" element={<NewOrderPage />} />
          <Route path="/dashboard/:id" element={<UserOrderPage />} />
          <Route path="/admin" element={<AdminOrdersPage />} />
          <Route path="/admin/:id" element={<AdminOrderPage />} />
        </Route>
        <Route path="*" element={
          <NoticePage title="Tidak ditemukan" heading="Halaman ini tidak ada">
            Alamatnya mungkin salah ketik atau halamannya sudah dipindah.
          </NoticePage>
        } />
      </Routes>
    </BrowserRouter>
  )
}
