import { AuthProvider }    from './context/AuthContext'
import { WishlistProvider } from './context/WishlistContext'
import { BookingProvider }  from './context/BookingContext'
import { AdminProvider }    from './context/AdminContext'
import ErrorBoundary from './components/common/ErrorBoundary'
import AppRouter from './routes/AppRouter'

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AdminProvider>
          <WishlistProvider>
            <BookingProvider>
              <AppRouter />
            </BookingProvider>
          </WishlistProvider>
        </AdminProvider>
      </AuthProvider>
    </ErrorBoundary>
  )
}
