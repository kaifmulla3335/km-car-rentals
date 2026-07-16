import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Search, CheckCircle, XCircle, Clock, Eye, X, Calendar, CheckSquare, Ban, Loader2, ChevronDown } from 'lucide-react'
import { useBooking } from '../../context/BookingContext'
import { formatINR, formatDate } from '../../utils/formatters'
import clsx from 'clsx'

const STATUS_CONFIG = {
  pending:   { label: 'Pending',   icon: <Clock       size={12} />, cls: 'bg-amber-100 text-amber-700',  dot: 'bg-amber-500'  },
  confirmed: { label: 'Confirmed', icon: <CheckCircle size={12} />, cls: 'bg-green-100 text-green-700',  dot: 'bg-green-500'  },
  cancelled: { label: 'Cancelled', icon: <XCircle     size={12} />, cls: 'bg-red-100 text-red-600',      dot: 'bg-red-500'    },
  completed: { label: 'Completed', icon: <CheckSquare size={12} />, cls: 'bg-blue-100 text-blue-600',    dot: 'bg-blue-500'   },
}

const FILTERS = ['all', 'pending', 'confirmed', 'cancelled', 'completed']

export default function AdminBookings() {
  const { bookings, approveBooking, rejectBooking, cancelBooking, completeBooking } = useBooking()
  const [search, setSearch]         = useState('')
  const [filter, setFilter]         = useState('all')
  const [detail, setDetail]         = useState(null)
  const [rejectModal, setRejectModal] = useState(null)
  const [rejectReason, setRejectReason] = useState('')
  const [actionLoading, setActionLoading] = useState(null)

  const filtered = bookings.filter(b => {
    const matchSearch =
      b.carName?.toLowerCase().includes(search.toLowerCase()) ||
      b.name?.toLowerCase().includes(search.toLowerCase()) ||
      b.id?.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || b.status === filter
    return matchSearch && matchFilter
  })

  const counts = FILTERS.reduce((acc, f) => {
    acc[f] = f === 'all' ? bookings.length : bookings.filter(b => b.status === f).length
    return acc
  }, {})

  const doAction = async (fn, id, extra) => {
    setActionLoading(id + extra)
    await new Promise(r => setTimeout(r, 400))
    fn(id, extra)
    setActionLoading(null)
    setDetail(null)
    setRejectModal(null)
  }

  return (
    <>
      <Helmet><title>Bookings — Admin</title></Helmet>
      <div>
        {/* Header */}
        <div className="mb-4">
          <h1 className="font-display text-xl sm:text-2xl text-surface-900">Bookings</h1>
          <p className="text-xs sm:text-sm text-surface-400 mt-0.5">{bookings.length} total bookings</p>
        </div>

        {/* Mobile: dropdown filter */}
        <div className="sm:hidden mb-3">
          <div className="relative">
            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
              className="input-base text-sm py-2.5 appearance-none pr-9 cursor-pointer font-medium capitalize"
            >
              {FILTERS.map(f => (
                <option key={f} value={f}>
                  {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)} ({counts[f]})
                </option>
              ))}
            </select>
            <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
          </div>
        </div>

        {/* Desktop: filter chips */}
        <div className="hidden sm:flex gap-2 mb-3 flex-wrap">
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={clsx(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all',
                filter === f
                  ? 'bg-primary-500 text-white border-primary-500'
                  : 'bg-white text-surface-600 border-surface-200 hover:border-primary-300'
              )}
            >
              {f === 'pending'   && <Clock       size={10} />}
              {f === 'confirmed' && <CheckCircle size={10} />}
              {f === 'cancelled' && <XCircle     size={10} />}
              {f === 'completed' && <CheckSquare size={10} />}
              <span className="capitalize">{f}</span>
              <span className={clsx('px-1.5 py-0.5 rounded-full text-[10px] font-bold',
                filter === f ? 'bg-white/20 text-white' : 'bg-surface-100 text-surface-500'
              )}>{counts[f]}</span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400" />
          <input className="input-base pl-10 text-sm py-2.5 w-full sm:max-w-sm"
            placeholder="Search by car, customer, ID..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        {/* ── Desktop table ── */}
        <div className="hidden md:block bg-white rounded-2xl border border-surface-200 overflow-hidden shadow-card">
          <table className="w-full text-sm">
            <thead className="bg-surface-50 border-b border-surface-200">
              <tr>
                {['Booking ID', 'Car', 'Customer', 'Dates', 'Amount', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100">
              {filtered.map(b => {
                const st = STATUS_CONFIG[b.status] || STATUS_CONFIG.pending
                return (
                  <tr key={b.id} className="hover:bg-surface-50 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-primary-600 whitespace-nowrap">{b.id}</td>
                    <td className="px-4 py-3 font-medium text-surface-800 whitespace-nowrap">{b.carName}</td>
                    <td className="px-4 py-3">
                      <p className="text-surface-700 whitespace-nowrap">{b.name}</p>
                      <p className="text-xs text-surface-400">{b.phone}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-surface-500 whitespace-nowrap">
                      {b.pickupDate ? formatDate(b.pickupDate) : '—'}
                      <br /><span className="text-surface-400">→ {b.returnDate ? formatDate(b.returnDate) : '—'}</span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-surface-800 whitespace-nowrap">
                      {b.pricing ? formatINR(b.pricing.total) : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <span className={clsx('flex items-center gap-1 w-fit px-2 py-1 rounded-full text-xs font-medium', st.cls)}>
                        {st.icon}{st.label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button onClick={() => setDetail(b)}
                          className="p-1.5 rounded-lg hover:bg-primary-50 text-surface-400 hover:text-primary-600 transition-colors" title="View">
                          <Eye size={14} />
                        </button>
                        {b.status === 'pending' && (
                          <>
                            <button onClick={() => doAction(approveBooking, b.id, 'approve')}
                              disabled={actionLoading === b.id + 'approve'}
                              className="p-1.5 rounded-lg hover:bg-green-50 text-surface-400 hover:text-green-600 transition-colors" title="Approve">
                              {actionLoading === b.id + 'approve' ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle size={14} />}
                            </button>
                            <button onClick={() => { setRejectModal(b); setRejectReason('') }}
                              className="p-1.5 rounded-lg hover:bg-red-50 text-surface-400 hover:text-red-500 transition-colors" title="Reject">
                              <Ban size={14} />
                            </button>
                          </>
                        )}
                        {b.status === 'confirmed' && (
                          <>
                            <button onClick={() => doAction(completeBooking, b.id, 'complete')}
                              className="p-1.5 rounded-lg hover:bg-blue-50 text-surface-400 hover:text-blue-600 transition-colors" title="Mark Complete">
                              <CheckSquare size={14} />
                            </button>
                            <button onClick={() => doAction(cancelBooking, b.id, 'cancel')}
                              className="p-1.5 rounded-lg hover:bg-red-50 text-surface-400 hover:text-red-500 transition-colors" title="Cancel">
                              <XCircle size={14} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12">
              <Calendar size={28} className="mx-auto mb-2 text-surface-200" />
              <p className="text-sm text-surface-400">No bookings found</p>
            </div>
          )}
        </div>

        {/* ── Mobile cards ── */}
        <div className="md:hidden space-y-3">
          {filtered.map(b => {
            const st = STATUS_CONFIG[b.status] || STATUS_CONFIG.pending
            return (
              <div key={b.id} className="bg-white rounded-2xl border border-surface-200 p-4 shadow-card">
                {/* Top row */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-surface-900 text-sm truncate">{b.carName}</p>
                    <p className="text-[10px] font-mono text-primary-500 mt-0.5">{b.id}</p>
                  </div>
                  <span className={clsx('flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap flex-shrink-0', st.cls)}>
                    {st.icon}{st.label}
                  </span>
                </div>

                {/* Info */}
                <div className="text-xs text-surface-500 space-y-0.5 mb-3">
                  <p>👤 {b.name} {b.phone && `· ${b.phone}`}</p>
                  <p>📅 {b.pickupDate ? formatDate(b.pickupDate) : '—'} → {b.returnDate ? formatDate(b.returnDate) : '—'}</p>
                </div>

                {/* Bottom row */}
                <div className="flex items-center justify-between pt-2 border-t border-surface-100">
                  <p className="font-bold text-primary-600 text-sm">
                    {b.pricing ? formatINR(b.pricing.total) : '—'}
                  </p>
                  <div className="flex gap-1.5">
                    <button onClick={() => setDetail(b)}
                      className="text-xs px-2.5 py-1.5 border border-surface-200 rounded-xl text-surface-600 hover:bg-surface-50 transition-colors">
                      View
                    </button>
                    {b.status === 'pending' && (
                      <>
                        <button onClick={() => doAction(approveBooking, b.id, 'approve')}
                          disabled={actionLoading === b.id + 'approve'}
                          className="text-xs px-2.5 py-1.5 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors flex items-center gap-1">
                          {actionLoading === b.id + 'approve' ? <Loader2 size={11} className="animate-spin" /> : <CheckCircle size={11} />}
                          Approve
                        </button>
                        <button onClick={() => { setRejectModal(b); setRejectReason('') }}
                          className="text-xs px-2.5 py-1.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors flex items-center gap-1">
                          <Ban size={11} /> Reject
                        </button>
                      </>
                    )}
                    {b.status === 'confirmed' && (
                      <>
                        <button onClick={() => doAction(completeBooking, b.id, 'complete')}
                          className="text-xs px-2.5 py-1.5 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors">
                          Complete
                        </button>
                        <button onClick={() => doAction(cancelBooking, b.id, 'cancel')}
                          className="text-xs px-2.5 py-1.5 border border-red-200 text-red-500 rounded-xl hover:bg-red-50">
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
          {filtered.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border border-surface-200">
              <Calendar size={28} className="mx-auto mb-2 text-surface-200" />
              <p className="text-sm text-surface-400">No bookings found</p>
            </div>
          )}
        </div>

        {/* ── Detail modal ── */}
        {detail && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-xl max-h-[85vh] flex flex-col">
              <div className="flex items-center justify-between px-5 py-4 border-b border-surface-200 flex-shrink-0">
                <h2 className="font-display text-base text-surface-900">Booking Details</h2>
                <button onClick={() => setDetail(null)} className="p-1.5 rounded-lg hover:bg-surface-100">
                  <X size={16} className="text-surface-500" />
                </button>
              </div>
              <div className="overflow-y-auto flex-1 p-5 space-y-0">
                {[
                  ['Booking ID',  detail.id, 'mono'],
                  ['Car',         detail.carName],
                  ['Customer',    detail.name],
                  ['Phone',       detail.phone || '—'],
                  ['Email',       detail.email || '—'],
                  ['Pickup',      detail.pickupLoc || '—'],
                  ['Drop-off',    detail.dropLoc || '—'],
                  ['Pickup Date', detail.pickupDate ? formatDate(detail.pickupDate) : '—'],
                  ['Return Date', detail.returnDate ? formatDate(detail.returnDate) : '—'],
                  ['Duration',    `${detail.days} day${detail.days > 1 ? 's' : ''}`],
                  ['Base Amount', detail.pricing ? formatINR(detail.pricing.baseAmount) : '—'],
                  ['GST (18%)',   detail.pricing ? formatINR(detail.pricing.gst) : '—'],
                  ['Total',       detail.pricing ? formatINR(detail.pricing.total) : '—'],
                  ['Status',      detail.status],
                  ...(detail.cancelReason ? [['Cancel Reason', detail.cancelReason]] : []),
                ].map(([label, value, type]) => (
                  <div key={label} className="flex justify-between items-center py-2.5 border-b border-surface-50 gap-3">
                    <span className="text-xs text-surface-400 flex-shrink-0">{label}</span>
                    <span className={clsx(
                      'text-xs font-semibold text-surface-800 text-right break-all',
                      type === 'mono' && 'font-mono text-primary-600',
                      label === 'Status' && STATUS_CONFIG[value]?.cls && `px-2 py-0.5 rounded-full ${STATUS_CONFIG[value].cls}`
                    )}>{value}</span>
                  </div>
                ))}
              </div>

              {/* Action buttons inside detail modal */}
              <div className="px-5 pb-4 flex-shrink-0 pt-3 border-t border-surface-100">
                {detail.status === 'pending' && (
                  <div className="flex gap-2 mb-2">
                    <button onClick={() => doAction(approveBooking, detail.id, 'approve')}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold rounded-xl transition-colors">
                      <CheckCircle size={14} /> Approve
                    </button>
                    <button onClick={() => { setRejectModal(detail); setDetail(null); setRejectReason('') }}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold rounded-xl transition-colors">
                      <Ban size={14} /> Reject
                    </button>
                  </div>
                )}
                {detail.status === 'confirmed' && (
                  <div className="flex gap-2 mb-2">
                    <button onClick={() => doAction(completeBooking, detail.id, 'complete')}
                      className="flex-1 py-2.5 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold rounded-xl transition-colors">
                      Mark Completed
                    </button>
                    <button onClick={() => doAction(cancelBooking, detail.id, 'cancel')}
                      className="flex-1 py-2.5 border border-red-200 text-red-500 text-sm font-semibold rounded-xl hover:bg-red-50 transition-colors">
                      Cancel
                    </button>
                  </div>
                )}
                <button onClick={() => setDetail(null)} className="btn-secondary w-full py-2.5 text-sm">Close</button>
              </div>
            </div>
          </div>
        )}

        {/* ── Reject reason modal ── */}
        {rejectModal && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl p-5">
              <h3 className="font-display text-base text-surface-900 mb-1">Reject Booking</h3>
              <p className="text-xs text-surface-400 mb-4">Booking: <span className="font-mono text-primary-600">{rejectModal.id}</span></p>
              <div className="mb-4">
                <label className="label-base">Reason for rejection (optional)</label>
                <textarea className="input-base resize-none text-sm" rows={3}
                  placeholder="e.g. Car not available on selected dates..."
                  value={rejectReason} onChange={e => setRejectReason(e.target.value)} />
              </div>
              <div className="flex gap-2">
                <button onClick={() => setRejectModal(null)} className="flex-1 py-2.5 border border-surface-200 rounded-xl text-sm text-surface-600 hover:bg-surface-50">
                  Back
                </button>
                <button onClick={() => doAction(rejectBooking, rejectModal.id, rejectReason)}
                  className="flex-1 py-2.5 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold rounded-xl transition-colors">
                  Confirm Reject
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}