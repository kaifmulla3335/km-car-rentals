import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Sparkles, Users, Calendar, Car, Fuel, Briefcase, Loader2, ChevronDown, ArrowLeft, AlertCircle, Link as LinkIcon } from 'lucide-react'
import { useNavigate, Link } from 'react-router-dom'
import aiService from '../../services/aiService'
import { cars } from '../../data/cars'
import { formatINR } from '../../utils/formatters'

const TRIP_TYPES = ['City Commute','Highway Drive','Hill Station','Goa Trip','Family Vacation','Business Travel','Off-road Adventure']
const FUEL_PREFS = ['No Preference','Petrol','Diesel','Electric','CNG']
const LUGGAGE    = ['Light (cabin bags)','Medium (2–3 bags)','Heavy (4+ bags)']
const INIT = { budget:'2000', travelers:'2', tripType:'Highway Drive', fuelType:'No Preference', luggage:'Medium (2–3 bags)', days:'3' }

// Minimum price in our fleet
const MIN_BUDGET = 1200
const MAX_BUDGET = 15000

const SelectField = ({ label, icon, value, onChange, options }) => (
  <div>
    <label className="flex items-center gap-1.5 text-xs font-medium text-surface-600 mb-1.5">{icon}{label}</label>
    <div className="relative">
      <select className="input-base text-sm py-3 appearance-none pr-8 cursor-pointer w-full"
        value={value} onChange={e => onChange(e.target.value)}>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
      <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
    </div>
  </div>
)

export default function AIRecommendation() {
  const [form, setForm]         = useState(INIT)
  const [loading, setLoading]   = useState(false)
  const [result, setResult]     = useState(null)
  const [error, setError]       = useState(null)
  const [budgetErr, setBudgetErr] = useState('')
  const navigate                = useNavigate()

  const set = (k, v) => {
    setForm(p => ({ ...p, [k]: v }))
    if (k === 'budget') setBudgetErr('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const budget = Number(form.budget)

    // Budget validation
    if (!budget || budget < MIN_BUDGET) {
      setBudgetErr(`Our cheapest car starts at ₹${MIN_BUDGET}/day. Please enter a budget of at least ₹${MIN_BUDGET}.`)
      return
    }
    if (budget > MAX_BUDGET) {
      setBudgetErr(`Maximum budget is ₹${MAX_BUDGET}/day.`)
      return
    }

    setLoading(true); setError(null); setResult(null)
    try { setResult(await aiService.recommend(form)) }
    catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  // Match recommended cars from our fleet
  const matchedCars = result?.recommendations?.map(rec => {
    const found = cars.find(c =>
      c.name.toLowerCase().includes(rec.carName?.toLowerCase().split(' ')[0] || '') ||
      rec.carName?.toLowerCase().includes(c.brand?.toLowerCase())
    )
    return { car: found, rec }
  }).filter(r => r.car) || []

  // Cars within budget (for suggestions when budget is too low)
  const affordableCars = cars.filter(c => c.available && c.pricePerDay <= Number(form.budget))

  return (
    <>
      <Helmet><title>AI Car Picks — KM Car Rentals</title></Helmet>

      <div className="pt-16 pb-12 bg-surface-50 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">

          {/* Back */}
          <button onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-sm text-surface-500 hover:text-surface-800 transition-colors mt-4 mb-3">
            <ArrowLeft size={15} /> Back
          </button>

          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-50 rounded-2xl mb-3">
              <Sparkles size={22} className="text-primary-500" />
            </div>
            <p className="section-eyebrow">Powered by AI</p>
            <h1 className="font-display text-xl sm:text-3xl text-surface-900 mb-1.5">
              Find your <span className="text-gradient">perfect match</span>
            </h1>
            <p className="text-surface-400 text-xs sm:text-sm max-w-xs mx-auto">
              Tell us about your trip and AI will recommend the ideal car instantly.
            </p>
          </div>

          {/* Form card */}
          <div className="bg-white rounded-2xl border border-surface-200 shadow-card p-4 sm:p-6 mb-5 max-w-xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Budget */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-surface-600 mb-1.5">
                  <span className="text-amber-500 font-bold text-sm leading-none">₹</span> Daily Budget
                </label>
                <input
                  type="number"
                  className={`input-base text-sm py-3 w-full ${budgetErr ? 'border-red-400 bg-red-50/50 focus:border-red-400' : ''}`}
                  value={form.budget}
                  min={MIN_BUDGET} max={MAX_BUDGET} step={100}
                  onChange={e => set('budget', e.target.value)}
                />
                {budgetErr ? (
                  <div className="flex items-start gap-1.5 mt-1.5">
                    <AlertCircle size={12} className="text-red-500 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-red-500">{budgetErr}</p>
                  </div>
                ) : (
                  <p className="text-[10px] text-surface-400 mt-1">
                    Our cars range from ₹{MIN_BUDGET}/day to ₹{MAX_BUDGET}/day
                  </p>
                )}
              </div>

              {/* Travelers */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-surface-600 mb-1.5">
                  <Users size={13} className="text-primary-500" /> Number of Travelers
                </label>
                <input type="number" className="input-base text-sm py-3 w-full" value={form.travelers}
                  min={1} max={9} onChange={e => set('travelers', e.target.value)} />
                <p className="text-[10px] text-surface-400 mt-1">Number of people</p>
              </div>

              {/* Duration */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-surface-600 mb-1.5">
                  <Calendar size={13} className="text-primary-500" /> Trip Duration (days)
                </label>
                <input type="number" className="input-base text-sm py-3 w-full" value={form.days}
                  min={1} max={30} onChange={e => set('days', e.target.value)} />
              </div>

              <SelectField label="Trip Type" icon={<Car size={13} className="text-primary-500" />}
                value={form.tripType} onChange={v => set('tripType', v)} options={TRIP_TYPES} />
              <SelectField label="Fuel Preference" icon={<Fuel size={13} className="text-primary-500" />}
                value={form.fuelType} onChange={v => set('fuelType', v)} options={FUEL_PREFS} />
              <SelectField label="Luggage" icon={<Briefcase size={13} className="text-primary-500" />}
                value={form.luggage} onChange={v => set('luggage', v)} options={LUGGAGE} />

              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl text-sm transition-all active:scale-[0.98] disabled:opacity-70 shadow-sm">
                {loading
                  ? <><Loader2 size={15} className="animate-spin" /> Finding your car...</>
                  : <><Sparkles size={15} /> Get AI Recommendation</>
                }
              </button>
            </form>
          </div>

          {/* Budget too low — show affordable cars */}
          {budgetErr && affordableCars.length === 0 && (
            <div className="max-w-xl mx-auto bg-amber-50 border border-amber-200 rounded-2xl p-5 text-center mb-5">
              <p className="text-2xl mb-2">😕</p>
              <p className="text-sm font-semibold text-amber-800 mb-1">No cars available in this budget</p>
              <p className="text-xs text-amber-700 mb-4">
                Our fleet starts from <strong>₹1,200/day</strong>. Please increase your budget or browse our full fleet.
              </p>
              <Link to="/cars"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white font-semibold rounded-xl text-sm hover:bg-primary-600 transition-colors">
                Browse Full Fleet →
              </Link>
            </div>
          )}

          {/* API Error */}
          {error && (
            <div className="max-w-xl mx-auto bg-red-50 border border-red-200 rounded-2xl p-4 text-center mb-5">
              <p className="text-red-500 text-sm font-medium mb-1">⚠️ {error}</p>
              <p className="text-xs text-surface-400">Check your API key in .env file</p>
            </div>
          )}

          {/* Results */}
          {result && (
            <div className="animate-fade-in">
              <h2 className="font-display text-lg sm:text-2xl text-surface-900 mb-5 text-center">
                ✨ AI Recommendations for your trip
              </h2>

              {result.rawResponse && (
                <div className="max-w-xl mx-auto bg-primary-50 border border-primary-100 rounded-2xl p-4 mb-5">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 bg-primary-500 rounded-xl flex items-center justify-center text-white flex-shrink-0 mt-0.5">
                      <Sparkles size={13} />
                    </div>
                    <p className="text-sm text-surface-700 leading-relaxed whitespace-pre-wrap">{result.rawResponse}</p>
                  </div>
                </div>
              )}

              {matchedCars.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
                  {matchedCars.map(({ car, rec }, i) => (
                    <div key={i} className="relative bg-white rounded-2xl border border-surface-200 shadow-card overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col">

                      {/* Best match badge */}
                      {i === 0 && (
                        <div className="absolute top-3 left-3 z-10 bg-primary-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                          🏆 Best Match
                        </div>
                      )}

                      {/* Car image — fixed height */}
                      <div className="relative h-48 bg-surface-100 overflow-hidden flex-shrink-0">
                        <img src={car.image} alt={car.name}
                          className="w-full h-full object-cover"
                          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80' }}
                        />
                        {car.badge && (
                          <div className={`absolute top-3 z-10 ${i === 0 ? 'left-28' : 'left-3'}`}>
                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                              car.badge === 'popular' ? 'bg-amber-500 text-white' :
                              car.badge === 'new'     ? 'bg-green-500 text-white' :
                              'bg-purple-600 text-white'
                            }`}>
                              {car.badge === 'popular' ? '🔥 POPULAR' : car.badge === 'new' ? '✨ NEW' : '💎 LUXURY'}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Car info — flex-grow so all cards same height */}
                      <div className="p-4 flex flex-col flex-1">
                        {/* Name + price */}
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <div>
                            <h3 className="font-display text-base sm:text-lg text-surface-900 leading-tight">{car.name}</h3>
                            <p className="text-xs text-surface-400 mt-0.5">{car.category}</p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-lg font-bold text-primary-600 leading-tight">{formatINR(car.pricePerDay)}</p>
                            <p className="text-[10px] text-surface-400">/day</p>
                          </div>
                        </div>

                        {/* Specs */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {[`${car.seats} seats`, car.fuelType, car.transmission].map(s => (
                            <span key={s} className="text-[11px] bg-surface-50 border border-surface-200 text-surface-600 px-2.5 py-1 rounded-lg">{s}</span>
                          ))}
                        </div>

                        {/* Spacer pushes buttons to bottom */}
                        <div className="flex-1" />

                        {/* Action buttons — always at bottom */}
                        <div className="flex gap-2 mt-2">
                          <Link to={`/cars/${car.id}`}
                            className="flex-1 flex items-center justify-center py-2.5 border border-surface-200 rounded-xl text-sm font-medium text-surface-700 hover:bg-surface-50 hover:border-surface-300 transition-all whitespace-nowrap">
                            View Details
                          </Link>
                          <Link to={`/booking/${car.id}`}
                            className="flex-1 flex items-center justify-center py-2.5 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-sm font-semibold transition-all active:scale-[0.98] shadow-sm whitespace-nowrap">
                            Book Now
                          </Link>
                        </div>
                      </div>

                      {/* AI reason */}
                      {rec.reason && (
                        <div className="mx-4 mb-4 p-3 bg-primary-50 border border-primary-100 rounded-xl">
                          <span className="text-[10px] font-bold text-primary-600 uppercase tracking-wider">AI Says · </span>
                          <span className="text-xs text-surface-600 leading-relaxed">{rec.reason}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  )
}