import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useAdmin } from '../context/AdminContext'
import MainLayout from '../layouts/MainLayout'
import AdminLayout from '../layouts/AdminLayout'
import PageLoader from '../components/common/PageLoader'

// User pages
const Home             = lazy(() => import('../pages/Home'))
const About            = lazy(() => import('../pages/About'))
const Cars             = lazy(() => import('../pages/Cars'))
const CarDetails       = lazy(() => import('../pages/CarDetails'))
const Booking          = lazy(() => import('../pages/Booking'))
const Login            = lazy(() => import('../pages/Login'))
const Register         = lazy(() => import('../pages/Register'))
const Dashboard        = lazy(() => import('../pages/Dashboard'))
const Wishlist         = lazy(() => import('../pages/Wishlist'))
const AIRecommendation = lazy(() => import('../pages/AIRecommendation'))
const NotFound         = lazy(() => import('../pages/NotFound'))

// Admin pages
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'))
const AdminCars      = lazy(() => import('../pages/admin/AdminCars'))
const AdminBookings  = lazy(() => import('../pages/admin/AdminBookings'))
const AdminUsers     = lazy(() => import('../pages/admin/AdminUsers'))

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()
  if (loading) return <PageLoader />
  return isAuthenticated ? children : <Navigate to="/login" replace />
}

function GuestRoute({ children }) {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children
}

function AdminRoute({ children }) {
  const { isAdmin, loading } = useAdmin()
  if (loading) return <PageLoader />
  return isAdmin ? children : <Navigate to="/login" replace />
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* User routes */}
          <Route element={<MainLayout />}>
            <Route path="/"                  element={<Home />} />
            <Route path="/about"             element={<About />} />
            <Route path="/cars"              element={<Cars />} />
            <Route path="/cars/:id"          element={<CarDetails />} />
            <Route path="/ai-recommendation" element={<AIRecommendation />} />
            <Route path="/wishlist"          element={<Wishlist />} />
            <Route path="/booking/:carId"    element={<ProtectedRoute><Booking /></ProtectedRoute>} />
            <Route path="/dashboard"         element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          </Route>

          {/* Auth — single page with User/Admin toggle */}
          <Route path="/login"    element={<GuestRoute><Login /></GuestRoute>} />
          <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

          {/* Admin routes — protected by AdminRoute */}
          <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
            <Route index           element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="cars"      element={<AdminCars />} />
            <Route path="bookings"  element={<AdminBookings />} />
            <Route path="users"     element={<AdminUsers />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}