import { Helmet } from 'react-helmet-async'
import { Car, Calendar, Users, TrendingUp, CheckCircle, XCircle, Clock } from 'lucide-react'
import { cars as defaultCars } from '../../data/cars'
import { useBooking } from '../../context/BookingContext'
import { formatINR, formatDate } from '../../utils/formatters'

const STATUS_ICON = {
  confirmed: <CheckCircle size={14} className="text-green-500 flex-shrink-0" />,
  cancelled:  <XCircle    size={14} className="text-red-400 flex-shrink-0"   />,
  pending:    <Clock       size={14} className="text-amber-500 flex-shrink-0" />,
}

export default function AdminDashboard() {
  const { bookings } = useBooking()
  const adminCars = (() => {
    try { return JSON.parse(localStorage.getItem('km_admin_cars')) || defaultCars }
    catch { return defaultCars }
  })()
  const users = JSON.parse(localStorage.getItem('km_users') || '[]')

  const totalRevenue = bookings
    .filter(b => b.status === 'confirmed')
    .reduce((sum, b) => sum + (b.pricing?.total || 0), 0)

  const STATS = [
    { label: 'Total Cars',     value: adminCars.length,        icon: <Car        size={18} />, color: 'text-primary-600', bg: 'bg-primary-50',  border: 'border-primary-100' },
    { label: 'Total Bookings', value: bookings.length,         icon: <Calendar   size={18} />, color: 'text-green-600',   bg: 'bg-green-50',    border: 'border-green-100'   },
    { label: 'Users',          value: users.length,            icon: <Users      size={18} />, color: 'text-purple-600',  bg: 'bg-purple-50',   border: 'border-purple-100'  },
    { label: 'Revenue',        value: formatINR(totalRevenue), icon: <TrendingUp size={18} />, color: 'text-amber-600',   bg: 'bg-amber-50',    border: 'border-amber-100'   },
  ]

  const availableCount   = adminCars.filter(c => c.available).length
  const unavailableCount = adminCars.length - availableCount
  const categoryMap      = ['Hatchback','Sedan','SUV','MPV','Luxury','Electric'].map(cat => ({
    cat, count: adminCars.filter(c => c.category === cat).length
  }))

  return (
    <>
      <Helmet><title>Dashboard — Admin</title></Helmet>

      <div>
        {/* Page title */}
        <div className="mb-4 sm:mb-6">
          <h1 className="font-display text-xl sm:text-2xl text-surface-900">Dashboard</h1>
          <p className="text-xs sm:text-sm text-surface-400 mt-0.5">Welcome back! Here's your overview.</p>
        </div>

        {/* Stats — 2x2 on mobile, 4 cols on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 mb-4 sm:mb-6">
          {STATS.map(({ label, value, icon, color, bg, border }) => (
            <div key={label} className={`bg-white rounded-2xl border ${border} p-3.5 sm:p-5 shadow-card`}>
              <div className={`w-9 h-9 sm:w-10 sm:h-10 ${bg} rounded-xl flex items-center justify-center mb-2.5 sm:mb-3 ${color}`}>
                {icon}
              </div>
              <p className={`text-xl sm:text-2xl font-bold ${color}`}>{value}</p>
              <p className="text-[11px] sm:text-xs text-surface-400 mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Bottom grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">

          {/* Recent bookings */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-surface-200 p-4 sm:p-5 shadow-card">
            <h2 className="font-display text-sm sm:text-base text-surface-900 mb-3 sm:mb-4">Recent Bookings</h2>
            {bookings.length === 0 ? (
              <div className="text-center py-8 sm:py-10">
                <Calendar size={24} className="mx-auto mb-2 text-surface-200" />
                <p className="text-sm text-surface-400">No bookings yet</p>
              </div>
            ) : (
              <div className="space-y-2">
                {[...bookings].slice(0, 6).map(b => (
                  <div key={b.id} className="flex items-center gap-2.5 sm:gap-3 p-2.5 sm:p-3 bg-surface-50 rounded-xl">
                    <div className="flex-shrink-0 mt-0.5">
                      {STATUS_ICON[b.status] || STATUS_ICON.pending}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-surface-800 truncate">{b.carName}</p>
                      <p className="text-[10px] sm:text-xs text-surface-400 truncate">
                        {b.name} · {b.pickupDate ? formatDate(b.pickupDate) : '—'}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs sm:text-sm font-semibold text-primary-600">
                        {b.pricing ? formatINR(b.pricing.total) : '—'}
                      </p>
                      <p className="text-[9px] font-mono text-surface-300 hidden sm:block">{b.id}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Fleet status */}
          <div className="bg-white rounded-2xl border border-surface-200 p-4 sm:p-5 shadow-card">
            <h2 className="font-display text-sm sm:text-base text-surface-900 mb-3 sm:mb-4">Fleet Status</h2>
            <div className="space-y-3">
              {/* Available bar */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-surface-500">Available</span>
                  <span className="font-bold text-green-600">{availableCount}</span>
                </div>
                <div className="w-full bg-surface-100 rounded-full h-1.5">
                  <div className="bg-green-500 h-1.5 rounded-full transition-all"
                    style={{ width: adminCars.length ? `${(availableCount / adminCars.length) * 100}%` : '0%' }} />
                </div>
              </div>
              {/* Unavailable bar */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-surface-500">Unavailable</span>
                  <span className="font-bold text-red-500">{unavailableCount}</span>
                </div>
                <div className="w-full bg-surface-100 rounded-full h-1.5">
                  <div className="bg-red-400 h-1.5 rounded-full transition-all"
                    style={{ width: adminCars.length ? `${(unavailableCount / adminCars.length) * 100}%` : '0%' }} />
                </div>
              </div>

              {/* Category breakdown */}
              <div className="border-t border-surface-100 pt-3">
                <p className="text-[10px] font-semibold text-surface-400 uppercase tracking-wider mb-2">By Category</p>
                <div className="space-y-1.5">
                  {categoryMap.map(({ cat, count }) => (
                    <div key={cat} className="flex justify-between items-center">
                      <span className="text-xs text-surface-500">{cat}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 sm:w-20 bg-surface-100 rounded-full h-1.5">
                          <div className="bg-primary-400 h-1.5 rounded-full"
                            style={{ width: adminCars.length ? `${(count / adminCars.length) * 100}%` : '0%' }} />
                        </div>
                        <span className="text-xs font-semibold text-surface-700 w-4 text-right">{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}