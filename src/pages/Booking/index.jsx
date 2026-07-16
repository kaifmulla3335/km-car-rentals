/**
 * src/pages/Booking/index.jsx — Step 5
 * Full booking form: dates, location, add-ons, price calc, GST, localStorage persist
 */
import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Calendar, MapPin, User, CheckCircle, ArrowLeft, Shield } from 'lucide-react'
import { useCarById } from '../../hooks/useCars'
import { useAuth } from '../../context/AuthContext'
import { useBooking } from '../../context/BookingContext'
import { formatINR, calcDays, todayStr, daysFromToday } from '../../utils/formatters'
import { validateBookingDates } from '../../utils/validators'
import toast from 'react-hot-toast'

const LOCATIONS = ['Pune Airport', 'Shivajinagar', 'Koregaon Park', 'Hinjewadi', 'Wakad']
const ADDONS = [
  { id: 'gps',       name: '📍 GPS Navigation',  pricePerDay: 300 },
  { id: 'insurance', name: '🛡️ Full Insurance',   pricePerDay: 500 },
  { id: 'driver',    name: '👤 Driver Included',  pricePerDay: 800 },
  { id: 'baby_seat', name: '👶 Baby Seat',        pricePerDay: 200 },
]

export default function Booking() {
  const { carId } = useParams()
  const navigate = useNavigate()
  const { car, loading } = useCarById(carId)
  const { user } = useAuth()
  const { calculatePrice, createBooking } = useBooking()

  const [form, setForm] = useState({
    pickupDate:   todayStr(),
    returnDate:   daysFromToday(3),
    pickupLoc:    'Pune Airport',
    dropLoc:      'Pune Airport',
    name:         user?.name  || '',
    email:        user?.email || '',
    phone:        user?.phone || '',
    license:      '',
  })
  const [selectedAddons, setSelectedAddons] = useState([])
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const toggleAddon = (addon) => {
    setSelectedAddons(p =>
      p.find(a => a.id === addon.id)
        ? p.filter(a => a.id !== addon.id)
        : [...p, addon]
    )
  }

  const days   = calcDays(form.pickupDate, form.returnDate)
  const pricing = car ? calculatePrice(car.pricePerDay, days, selectedAddons.map(a => ({ price: a.pricePerDay }))) : null

  const handleSubmit = async () => {
    const dateValidation = validateBookingDates(form.pickupDate, form.returnDate)
    if (!dateValidation.valid) { setErrors(dateValidation.errors); return }
    if (!form.name || !form.phone) { toast.error('Please fill all required fields'); return }

    setSubmitting(true)
    const booking = await createBooking({
      carId:    car.id,
      carName:  car.name,
      userId:   user.id,
      ...form,
      addons:   selectedAddons,
      days,
      pricing,
    })
    setSubmitting(false)
    navigate(`/dashboard?booking=${booking.id}`)
  }

  if (loading) return <div className="page-wrapper container-app"><div className="skeleton h-96 rounded-2xl" /></div>
  if (!car) return <div className="page-wrapper container-app text-center"><p>Car not found</p></div>

  return (
    <>
      <Helmet><title>Book {car.name} — KM Car Rentals</title></Helmet>

      <div className="page-wrapper">
        <div className="container-app">
          <button onClick={() => navigate(-1)} className="btn-ghost mb-6 -ml-2 text-surface-500">
            <ArrowLeft size={18} /> Back
          </button>
          <p className="section-eyebrow">Secure Booking</p>
          <h1 className="section-title mb-8">Complete your <span className="text-gradient">reservation</span></h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* ── Form ── */}
            <div className="lg:col-span-2 space-y-6">
              {/* Trip details */}
              <div className="card p-6">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-surface-500  uppercase tracking-wider mb-5 pb-4 border-b border-surface-200 ">
                  <Calendar size={16} className="text-primary-500" /> Trip Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label-base">Pickup Date *</label>
                    <input type="date" className="input-base" value={form.pickupDate} min={todayStr()}
                      onChange={e => set('pickupDate', e.target.value)} />
                    {errors.pickupDate && <p className="text-xs text-red-500 mt-1">{errors.pickupDate}</p>}
                  </div>
                  <div>
                    <label className="label-base">Return Date *</label>
                    <input type="date" className="input-base" value={form.returnDate} min={form.pickupDate}
                      onChange={e => set('returnDate', e.target.value)} />
                    {errors.returnDate && <p className="text-xs text-red-500 mt-1">{errors.returnDate}</p>}
                  </div>
                  <div>
                    <label className="label-base">Pickup Location</label>
                    <select className="input-base" value={form.pickupLoc} onChange={e => set('pickupLoc', e.target.value)}>
                      {LOCATIONS.map(l => <option key={l}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label-base">Drop-off Location</label>
                    <select className="input-base" value={form.dropLoc} onChange={e => set('dropLoc', e.target.value)}>
                      {LOCATIONS.map(l => <option key={l}>{l}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Personal details */}
              <div className="card p-6">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-surface-500  uppercase tracking-wider mb-5 pb-4 border-b border-surface-200 ">
                  <User size={16} className="text-primary-500" /> Your Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { key: 'name', label: 'Full Name *', type: 'text', ph: 'Rahul Sharma' },
                    { key: 'phone', label: 'Mobile *', type: 'tel', ph: '+91 98765 43210' },
                    { key: 'email', label: 'Email', type: 'email', ph: 'rahul@email.com' },
                    { key: 'license', label: 'License Number', type: 'text', ph: 'MH12 2019 0001234' },
                  ].map(({ key, label, type, ph }) => (
                    <div key={key}>
                      <label className="label-base">{label}</label>
                      <input type={type} className="input-base" placeholder={ph}
                        value={form[key]} onChange={e => set(key, e.target.value)} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Add-ons */}
              <div className="card p-6">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-surface-500  uppercase tracking-wider mb-5 pb-4 border-b border-surface-200 ">
                  <Shield size={16} className="text-primary-500" /> Optional Add-ons
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ADDONS.map(addon => {
                    const active = selectedAddons.find(a => a.id === addon.id)
                    return (
                      <button key={addon.id} onClick={() => toggleAddon(addon)}
                        className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all ${
                          active ? 'border-primary-500 bg-primary-50 ' : 'border-surface-200  hover:border-primary-300'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${active ? 'bg-primary-500 border-primary-500' : 'border-surface-200 '}`}>
                          {active && <CheckCircle size={12} className="text-white fill-white" />}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-surface-800 ">{addon.name}</p>
                          <p className="text-xs text-surface-400">{formatINR(addon.pricePerDay)}/day</p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* ── Summary ── */}
            <div className="lg:col-span-1">
              <div className="card p-6 sticky top-24">
                <div className="flex items-center gap-4 pb-5 mb-5 border-b border-surface-200 ">
                  <div className="w-16 h-12 rounded-xl overflow-hidden bg-surface-100  flex-shrink-0">
                    <img src={car.image} alt={car.name} className="w-full h-full object-cover"
                      onError={e => { e.target.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&q=70' }} />
                  </div>
                  <div>
                    <p className="font-display text-base text-surface-900 ">{car.name}</p>
                    <p className="text-xs text-surface-400">{car.category}</p>
                  </div>
                </div>

                {pricing && (
                  <div className="space-y-3 text-sm mb-5">
                    <div className="flex justify-between"><span className="text-surface-500">Base rate</span><span>{formatINR(car.pricePerDay)}/day</span></div>
                    <div className="flex justify-between"><span className="text-surface-500">Duration</span><span>{days} day{days > 1 ? 's' : ''}</span></div>
                    <div className="flex justify-between"><span className="text-surface-500">Base amount</span><span>{formatINR(pricing.baseAmount)}</span></div>
                    {pricing.addonAmount > 0 && <div className="flex justify-between"><span className="text-surface-500">Add-ons</span><span>{formatINR(pricing.addonAmount)}</span></div>}
                    <div className="flex justify-between"><span className="text-surface-500">GST (18%)</span><span>{formatINR(pricing.gst)}</span></div>
                    <div className="flex justify-between"><span className="text-surface-500">Security deposit</span><span>{formatINR(car.deposit)}</span></div>
                    <div className="flex justify-between font-semibold text-base pt-3 border-t border-surface-200 ">
                      <span className="text-surface-800 ">Total</span>
                      <span className="text-primary-500">{formatINR(pricing.total + car.deposit)}</span>
                    </div>
                    <p className="text-xs text-surface-400">Deposit refunded on safe return</p>
                  </div>
                )}

                <button onClick={handleSubmit} disabled={submitting}
                  className="btn-primary w-full py-3.5 text-base disabled:opacity-70"
                >
                  {submitting ? 'Sending Request...' : 'Send Booking Request →'}
                </button>
                <div className="flex flex-wrap gap-3 justify-center mt-4">
                  {['✓ Free cancellation', '✓ Instant confirmation', '✓ Secure'].map(t => (
                    <span key={t} className="text-[10px] text-surface-400">{t}</span>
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