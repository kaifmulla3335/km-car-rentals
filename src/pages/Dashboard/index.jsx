import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Calendar, Clock, Car, LogOut, User, Settings, ChevronRight, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useBooking } from '../../context/BookingContext'
import { formatINR, formatDate } from '../../utils/formatters'
import EmptyState from '../../components/common/EmptyState'
import { Link } from 'react-router-dom'
import clsx from 'clsx'

const STATUS_STYLES = {
  pending:   'bg-amber-100 text-amber-700',
  confirmed: 'bg-green-100 text-green-700',
  cancelled:  'bg-red-100 text-red-600',
  completed:  'bg-blue-100 text-blue-600',
}

const STATUS_INFO = {
  pending:   '⏳ Awaiting admin approval',
  confirmed: '✅ Booking confirmed',
  cancelled:  '❌ Booking cancelled',
  completed:  '🏁 Trip completed',
}

const TABS = [
  { id: 'bookings', label: 'My Bookings', Icon: Calendar },
  { id: 'profile',  label: 'Profile',     Icon: User     },
  { id: 'settings', label: 'Settings',    Icon: Settings },
]

export default function Dashboard() {
  const { user, logout, updateProfile } = useAuth()
  const { getUserBookings, cancelBooking } = useBooking()
  const [tab, setTab]           = useState('bookings')
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', phone: user?.phone || '' })
  const [saving, setSaving]     = useState(false)
  const [cancelId, setCancelId] = useState(null)

  const myBookings = getUserBookings(user?.id)
  const upcoming   = myBookings.filter(b => b.status === 'confirmed' && new Date(b.pickupDate) >= new Date())
  const completed  = myBookings.filter(b => b.status !== 'confirmed' || new Date(b.pickupDate) < new Date())

  const handleSave = async () => {
    setSaving(true)
    await updateProfile(profileForm)
    setSaving(false)
  }

  const handleCancel = (id) => {
    cancelBooking(id)
    setCancelId(null)
  }

  return (
    <>
      <Helmet><title>Dashboard — KM Car Rentals</title></Helmet>
      <div className="pt-16 pb-12 bg-surface-50 min-h-screen">
        <div className="max-w-3xl mx-auto px-3 sm:px-6">

          {/* ── User header ── */}
          <div className="flex items-center gap-3 sm:gap-4 py-5 sm:py-6">
            <img src={user?.avatar} alt={user?.name}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 border-primary-200 object-cover flex-shrink-0 bg-primary-100"
              onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'U')}&background=3b82f6&color=fff&size=64` }}
            />
            <div className="flex-1 min-w-0">
              <h1 className="font-display text-lg sm:text-2xl text-surface-900 truncate">
                Hey, {user?.name?.split(' ')[0]}! 👋
              </h1>
              <p className="text-xs sm:text-sm text-surface-400 truncate">{user?.email}</p>
            </div>
            <button onClick={logout}
              className="flex items-center gap-1.5 text-xs text-red-500 hover:bg-red-50 px-2.5 py-1.5 rounded-xl transition-colors border border-red-200 flex-shrink-0">
              <LogOut size={13} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>

          {/* ── Stats row ── */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4 sm:mb-5">
            {[
              { label: 'Total\nBookings', val: myBookings.length, Icon: Calendar, color: 'text-primary-500', bg: 'bg-primary-50' },
              { label: 'Upcoming',        val: upcoming.length,   Icon: Clock,    color: 'text-green-500',  bg: 'bg-green-50'   },
              { label: 'Completed',       val: completed.length,  Icon: Car,      color: 'text-surface-400',bg: 'bg-surface-100' },
            ].map(({ label, val, Icon, color, bg }) => (
              <div key={label} className="bg-white rounded-2xl border border-surface-200 p-3 sm:p-4 text-center shadow-card">
                <div className={`w-8 h-8 sm:w-9 sm:h-9 ${bg} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                  <Icon size={16} className={color} />
                </div>
                <p className="text-xl sm:text-2xl font-bold text-surface-900">{val}</p>
                <p className="text-[10px] sm:text-xs text-surface-400 mt-0.5 whitespace-pre-line leading-tight">{label}</p>
              </div>
            ))}
          </div>

          {/* ── Tabs ── */}
          <div className="flex bg-white border border-surface-200 rounded-2xl p-1 mb-4 gap-1 shadow-card overflow-x-auto">
            {TABS.map(({ id, label, Icon }) => (
              <button key={id} onClick={() => setTab(id)}
                className={clsx(
                  'flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex-1 whitespace-nowrap',
                  tab === id
                    ? 'bg-primary-500 text-white shadow-sm'
                    : 'text-surface-500 hover:text-surface-800 hover:bg-surface-50'
                )}
              >
                <Icon size={13} />
                <span>{label}</span>
              </button>
            ))}
          </div>

          {/* ── Bookings tab ── */}
          {tab === 'bookings' && (
            <div className="space-y-3 animate-fade-in">
              {myBookings.length === 0 ? (
                <EmptyState icon="🚗" title="No bookings yet"
                  description="Browse our fleet and book your first car!"
                  action={<Link to="/cars" className="btn-primary">Browse Fleet</Link>}
                />
              ) : (
                myBookings.map(b => (
                  <div key={b.id} className="bg-white rounded-2xl border border-surface-200 p-4 shadow-card">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-display text-base text-surface-900">{b.carName}</h3>
                          <span className={clsx('badge text-[10px] font-semibold px-2 py-0.5 rounded-full', STATUS_STYLES[b.status] || STATUS_STYLES.confirmed)}>
                            {b.status}
                          </span>
                        </div>
                        <p className="text-xs text-surface-400 mt-1">
                          {b.pickupDate ? formatDate(b.pickupDate) : '—'} → {b.returnDate ? formatDate(b.returnDate) : '—'} · {b.days} day{b.days > 1 ? 's' : ''} · {b.pickupLoc}
                        </p>
                        <p className="text-xs font-mono text-primary-500 mt-0.5">{b.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-surface-100">
                      {b.pricing && (
                        <p className="text-sm font-bold text-surface-800">{formatINR(b.pricing.total)}</p>
                      )}
                      {(b.status === 'pending' || b.status === 'confirmed') && (
                        <button onClick={() => setCancelId(b.id)}
                          className="text-xs text-red-500 border border-red-200 px-3 py-1.5 rounded-xl hover:bg-red-50 transition-colors ml-auto">
                          Cancel
                        </button>
                      )}
                      {b.status === 'pending' && (
                        <p className="text-[10px] text-amber-600 flex items-center gap-1 ml-auto mr-2">
                          <span>⏳</span> Awaiting approval
                        </p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ── Profile tab ── */}
          {tab === 'profile' && (
            <div className="bg-white rounded-2xl border border-surface-200 p-4 sm:p-5 shadow-card animate-fade-in">
              <h2 className="font-display text-base sm:text-lg text-surface-900 mb-4">Edit Profile</h2>
              <div className="space-y-3">
                <div>
                  <label className="label-base">Full Name</label>
                  <input className="input-base" value={profileForm.name}
                    onChange={e => setProfileForm(p => ({ ...p, name: e.target.value }))} />
                </div>
                <div>
                  <label className="label-base">Email</label>
                  <input className="input-base opacity-60 cursor-not-allowed" value={user?.email} disabled />
                  <p className="text-xs text-surface-400 mt-1">Email cannot be changed</p>
                </div>
                <div>
                  <label className="label-base">Phone</label>
                  <input className="input-base" value={profileForm.phone}
                    placeholder="+91 98765 43210"
                    onChange={e => setProfileForm(p => ({ ...p, phone: e.target.value }))} />
                </div>
                <button onClick={handleSave} disabled={saving} className="btn-primary w-full disabled:opacity-70">
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          )}

          {/* ── Settings tab ── */}
          {tab === 'settings' && (
            <div className="bg-white rounded-2xl border border-surface-200 p-4 sm:p-5 shadow-card animate-fade-in">
              <h2 className="font-display text-base sm:text-lg text-surface-900 mb-4">Account Settings</h2>
              <div className="space-y-1">
                {[
                  { label: 'Email Notifications', desc: 'Booking confirmations & offers' },
                  { label: 'SMS Alerts', desc: 'Pickup reminders' },
                  { label: 'WhatsApp Updates', desc: 'Trip updates on WhatsApp' },
                ].map(({ label, desc }) => (
                  <div key={label} className="flex items-center justify-between py-3 border-b border-surface-100 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-surface-800">{label}</p>
                      <p className="text-xs text-surface-400">{desc}</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-primary-500 cursor-pointer flex-shrink-0 ml-3" />
                  </div>
                ))}
              </div>
              <button onClick={logout}
                className="w-full flex items-center justify-center gap-2 mt-4 py-3 text-sm text-red-500 border border-red-200 rounded-xl hover:bg-red-50 transition-colors">
                <LogOut size={15} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Cancel confirm modal */}
      {cancelId && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-5 w-full max-w-sm shadow-xl animate-fade-in">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-base text-surface-900">Cancel Booking?</h3>
              <button onClick={() => setCancelId(null)} className="p-1 rounded-lg hover:bg-surface-100">
                <X size={16} className="text-surface-400" />
              </button>
            </div>
            <p className="text-sm text-surface-500 mb-4">This action cannot be undone. Your booking will be cancelled.</p>
            <div className="flex gap-2">
              <button onClick={() => setCancelId(null)} className="btn-secondary flex-1 py-2.5 text-sm">Keep it</button>
              <button onClick={() => handleCancel(cancelId)}
                className="flex-1 py-2.5 text-sm bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-colors">
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}