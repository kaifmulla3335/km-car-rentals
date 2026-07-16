import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Search, User, Eye, X } from 'lucide-react'
import { useBooking } from '../../context/BookingContext'
import { formatDate } from '../../utils/formatters'
import clsx from 'clsx'

export default function AdminUsers() {
  const { bookings } = useBooking()
  const [search, setSearch] = useState('')
  const [detail, setDetail] = useState(null)

  const users = JSON.parse(localStorage.getItem('km_users') || '[]')
    .map(({ password: _pw, ...u }) => u)

  const filtered = users.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  )

  const getUserBookings = (userId) => bookings.filter(b => b.userId === userId)

  return (
    <>
      <Helmet><title>Users — Admin</title></Helmet>
      <div>
        <div className="mb-6">
          <h1 className="font-display text-xl sm:text-2xl text-surface-900">Users</h1>
          <p className="text-sm text-surface-400 mt-1">{users.length} registered users</p>
        </div>

        <div className="relative mb-5">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
          <input className="input-base pl-9 w-full sm:max-w-xs" placeholder="Search users..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-surface-200 py-16 text-center">
            <User size={36} className="mx-auto mb-3 text-surface-300" />
            <p className="text-surface-400 font-medium">No users registered yet</p>
            <p className="text-xs text-surface-300 mt-1">Users appear here after they register on the site</p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden hidden sm:block">
              <table className="w-full text-sm">
                <thead className="bg-surface-50 border-b border-surface-200">
                  <tr>
                    {['User', 'Email', 'Phone', 'Joined', 'Bookings', 'Actions'].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-100">
                  {filtered.map(user => {
                    const ub = getUserBookings(user.id)
                    return (
                      <tr key={user.id} className="hover:bg-surface-50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <img src={user.avatar} alt={user.name}
                              className="w-8 h-8 rounded-full bg-primary-100 flex-shrink-0 object-cover"
                              onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=3b82f6&color=fff&size=32` }}
                            />
                            <span className="font-medium text-surface-800 whitespace-nowrap">{user.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-surface-500">{user.email}</td>
                        <td className="px-4 py-3 text-surface-500">{user.phone || '—'}</td>
                        <td className="px-4 py-3 text-surface-500 whitespace-nowrap">{user.createdAt ? formatDate(user.createdAt) : '—'}</td>
                        <td className="px-4 py-3">
                          <span className="bg-primary-50 text-primary-600 px-2.5 py-0.5 rounded-full text-xs font-semibold">{ub.length}</span>
                        </td>
                        <td className="px-4 py-3">
                          <button onClick={() => setDetail({ user, userBookings: ub })}
                            className="p-1.5 rounded-lg hover:bg-primary-50 text-surface-400 hover:text-primary-600 transition-colors">
                            <Eye size={15} />
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="sm:hidden space-y-3">
              {filtered.map(user => {
                const ub = getUserBookings(user.id)
                return (
                  <div key={user.id} className="bg-white rounded-2xl border border-surface-200 p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <img src={user.avatar} alt={user.name}
                        className="w-10 h-10 rounded-full object-cover bg-primary-100 flex-shrink-0"
                        onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=3b82f6&color=fff&size=40` }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-surface-800 truncate">{user.name}</p>
                        <p className="text-xs text-surface-400 truncate">{user.email}</p>
                      </div>
                      <span className="bg-primary-50 text-primary-600 px-2 py-0.5 rounded-full text-xs font-semibold flex-shrink-0">
                        {ub.length} bookings
                      </span>
                    </div>
                    <button onClick={() => setDetail({ user, userBookings: ub })}
                      className="btn-secondary w-full text-xs py-2">
                      View Profile
                    </button>
                  </div>
                )
              })}
            </div>
          </>
        )}

        {/* Detail modal */}
        {detail && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-xl max-h-[85vh] flex flex-col">
              <div className="flex items-center justify-between px-6 py-4 border-b border-surface-200 flex-shrink-0">
                <h2 className="font-display text-lg text-surface-900">User Profile</h2>
                <button onClick={() => setDetail(null)} className="p-2 rounded-lg hover:bg-surface-100">
                  <X size={18} className="text-surface-500" />
                </button>
              </div>
              <div className="overflow-y-auto flex-1 p-6">
                <div className="flex items-center gap-4 mb-5 pb-5 border-b border-surface-100">
                  <img src={detail.user.avatar} alt={detail.user.name}
                    className="w-14 h-14 rounded-full object-cover bg-primary-100 flex-shrink-0"
                    onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(detail.user.name)}&background=3b82f6&color=fff&size=56` }}
                  />
                  <div className="min-w-0">
                    <p className="font-semibold text-surface-900 truncate">{detail.user.name}</p>
                    <p className="text-sm text-surface-400 truncate">{detail.user.email}</p>
                    {detail.user.phone && <p className="text-sm text-surface-400">{detail.user.phone}</p>}
                  </div>
                </div>

                <h3 className="text-sm font-semibold text-surface-700 mb-3">
                  Booking History ({detail.userBookings.length})
                </h3>
                {detail.userBookings.length === 0 ? (
                  <p className="text-sm text-surface-400 text-center py-6">No bookings yet</p>
                ) : (
                  <div className="space-y-2">
                    {detail.userBookings.map(b => (
                      <div key={b.id} className="p-3 bg-surface-50 rounded-xl">
                        <div className="flex justify-between items-start gap-2">
                          <div className="min-w-0">
                            <p className="font-medium text-surface-800 text-sm truncate">{b.carName}</p>
                            <p className="text-xs text-surface-400 mt-0.5">{b.pickupDate ? formatDate(b.pickupDate) : '—'} · {b.days} days</p>
                          </div>
                          <span className={clsx('badge text-[10px] flex-shrink-0',
                            b.status === 'confirmed' ? 'badge-green' : 'badge-red'
                          )}>
                            {b.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="px-6 pb-5 flex-shrink-0">
                <button onClick={() => setDetail(null)} className="btn-secondary w-full">Close</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
