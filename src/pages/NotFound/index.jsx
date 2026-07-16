import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function NotFound() {
  return (
    <>
      <Helmet><title>404 Not Found — KM Car Rentals</title></Helmet>
      <div className="min-h-screen flex items-center justify-center bg-white  p-8">
        <div className="text-center max-w-md">
          <div className="text-8xl mb-6">🚗</div>
          <h1 className="text-6xl font-light text-surface-900  mb-3" style={{ fontFamily: 'Fraunces, serif' }}>404</h1>
          <h2 className="text-2xl font-light text-surface-700  mb-4" style={{ fontFamily: 'Fraunces, serif' }}>Road not found</h2>
          <p className="text-surface-400 mb-8">Looks like you took a wrong turn. Let's get you back on track.</p>
          <div className="flex gap-3 justify-center">
            <Link to="/" className="btn-primary">Go Home</Link>
            <Link to="/cars" className="btn-secondary">Browse Fleet</Link>
          </div>
        </div>
      </div>
    </>
  )
}
