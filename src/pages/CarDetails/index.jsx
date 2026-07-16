import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft, Heart, Users, Fuel, Settings, Calendar, CheckCircle, Zap, ChevronLeft, ChevronRight, MapPin, Sparkles } from 'lucide-react'
import { useCarById } from '../../hooks/useCars'
import { useWishlist } from '../../context/WishlistContext'
import { useAuth } from '../../context/AuthContext'
import { formatINR } from '../../utils/formatters'
import CarCard from '../../components/cards/CarCard'
import StarRating from '../../components/common/StarRating'
import { cars as allCars } from '../../data/cars'
import { Link } from 'react-router-dom'
import clsx from 'clsx'

export default function CarDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { car, loading, error } = useCarById(id)
  const { isWishlisted, toggleWishlist } = useWishlist()
  const { isAuthenticated } = useAuth()
  const [activeImg, setActiveImg] = useState(0)

  if (loading) return (
    <div className="page-wrapper container-app">
      <div className="animate-pulse space-y-4">
        <div className="skeleton h-56 sm:h-80 rounded-2xl" />
        <div className="skeleton h-8 w-2/3" />
        <div className="skeleton h-6 w-1/3" />
      </div>
    </div>
  )

  if (error || !car) return (
    <div className="page-wrapper container-app text-center">
      <div className="text-5xl mb-4">😕</div>
      <h2 className="section-title mb-4">Car not found</h2>
      <Link to="/cars" className="btn-primary">Back to Fleet</Link>
    </div>
  )

  const related = allCars.filter(c => c.category === car.category && c.id !== car.id).slice(0, 3)
  const gallery = car.galleryImages?.length ? car.galleryImages : [car.image]
  const wishlisted = isWishlisted(car.id)

  const handleBook = () => {
    if (!isAuthenticated) { navigate('/login'); return }
    navigate(`/booking/${car.id}`)
  }

  const SPECS = [
    { icon: <Users size={15} className="text-primary-500" />, label: 'Seats', val: `${car.seats} Passengers` },
    { icon: <Fuel size={15} className="text-primary-500" />, label: 'Fuel', val: car.fuelType },
    { icon: <Settings size={15} className="text-primary-500" />, label: 'Transmission', val: car.transmission },
    { icon: <Zap size={15} className="text-primary-500" />, label: 'Mileage', val: `${car.mileage} ${car.fuelType === 'Electric' ? 'km/charge' : 'km/l'}` },
  ]

  return (
    <>
      <Helmet><title>{car.name} — KM Car Rentals</title></Helmet>

      <div className="pt-16 pb-12 bg-surface-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">

          {/* Back */}
          <button onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-sm text-surface-500 hover:text-surface-800 transition-colors my-3 sm:my-4">
            <ArrowLeft size={16} /> Back
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8 mb-8 sm:mb-12">

            {/* ── Image Gallery ── */}
            <div>
              <div className="relative rounded-2xl overflow-hidden bg-surface-200 h-52 sm:h-72 md:h-88 lg:h-96">
                <img src={gallery[activeImg]} alt={car.name}
                  className="w-full h-full object-cover"
                  onError={e => { e.target.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80' }}
                />
                {!car.available && (
                  <div className="absolute inset-0 bg-surface-900/60 flex items-center justify-center">
                    <span className="bg-red-100 text-red-700 text-xs font-semibold px-3 py-1.5 rounded-xl">Currently Unavailable</span>
                  </div>
                )}
                {gallery.length > 1 && (
                  <>
                    <button onClick={() => setActiveImg(p => (p - 1 + gallery.length) % gallery.length)}
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center shadow hover:bg-white transition-colors">
                      <ChevronLeft size={16} />
                    </button>
                    <button onClick={() => setActiveImg(p => (p + 1) % gallery.length)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center shadow hover:bg-white transition-colors">
                      <ChevronRight size={16} />
                    </button>
                  </>
                )}
              </div>
              {gallery.length > 1 && (
                <div className="flex gap-2 mt-2">
                  {gallery.map((img, i) => (
                    <button key={i} onClick={() => setActiveImg(i)}
                      className={clsx('w-14 h-10 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0',
                        activeImg === i ? 'border-primary-500' : 'border-transparent opacity-50 hover:opacity-80')}>
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* ── Info ── */}
            <div className="bg-white rounded-2xl border border-surface-200 p-4 sm:p-6 shadow-card">

              {/* Title row */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="min-w-0">
                  <h1 className="font-display text-xl sm:text-2xl text-surface-900 leading-tight">{car.name}</h1>
                  <p className="text-xs text-surface-400 mt-0.5">{car.model} · {car.yearOfManuf}</p>
                </div>
                <button onClick={() => toggleWishlist(car)}
                  className={clsx('w-9 h-9 rounded-xl flex items-center justify-center border flex-shrink-0 transition-all',
                    wishlisted ? 'bg-red-500 border-red-500 text-white' : 'border-surface-200 text-surface-400 hover:border-red-400 hover:text-red-500')}>
                  <Heart size={16} className={wishlisted ? 'fill-current' : ''} />
                </button>
              </div>

              {/* Rating */}
              <StarRating rating={car.rating} reviews={car.reviews} size={14} />

              {/* Price */}
              <div className="mt-3 mb-3">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl sm:text-3xl font-bold text-primary-600">{formatINR(car.pricePerDay)}</span>
                  <span className="text-surface-400 text-sm">/ day</span>
                </div>
                <p className="text-xs text-surface-400 mt-0.5">
                  + {formatINR(car.deposit)} refundable deposit · 18% GST applicable
                </p>
              </div>

              {/* Description */}
              <p className="text-sm text-surface-500 leading-relaxed mb-4">{car.description}</p>

              {/* Specs grid — 2x2 compact */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4">
                {SPECS.map(({ icon, label, val }) => (
                  <div key={label} className="flex items-center gap-2.5 p-2.5 sm:p-3 bg-surface-50 rounded-xl border border-surface-100">
                    <div className="flex-shrink-0">{icon}</div>
                    <div className="min-w-0">
                      <p className="text-[10px] text-surface-400 leading-none">{label}</p>
                      <p className="text-xs sm:text-sm font-semibold text-surface-800 mt-0.5 truncate">{val}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA buttons — compact on mobile */}
              <div className="flex gap-2.5 mb-3">
                <button onClick={handleBook} disabled={!car.available}
                  className={clsx(
                    'flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all',
                    car.available
                      ? 'bg-primary-500 hover:bg-primary-600 text-white shadow-sm active:scale-[0.98]'
                      : 'bg-surface-200 text-surface-400 cursor-not-allowed'
                  )}>
                  <Calendar size={15} />
                  {car.available ? 'Book Now' : 'Unavailable'}
                </button>
                <Link to="/ai-recommendation"
                  className="flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-surface-200 text-sm font-medium text-surface-600 hover:border-primary-300 hover:text-primary-600 transition-all whitespace-nowrap">
                  <Sparkles size={14} className="text-yellow-500" /> AI Suggest
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
                <span className="flex items-center gap-1.5 text-xs text-green-600">
                  <CheckCircle size={13} className="text-green-500" /> Free cancellation
                </span>
                <span className="flex items-center gap-1.5 text-xs text-surface-500">
                  <MapPin size={13} className="text-primary-500" /> 5 pickup points
                </span>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="bg-white rounded-2xl border border-surface-200 p-4 sm:p-6 mb-6 shadow-card">
            <h2 className="font-display text-base sm:text-xl text-surface-900 mb-4">Features &amp; Amenities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
              {car.features.map(f => (
                <div key={f} className="flex items-center gap-2 text-xs sm:text-sm text-surface-600 bg-surface-50 px-3 py-2 rounded-xl border border-surface-100">
                  <CheckCircle size={13} className="text-primary-500 flex-shrink-0" />
                  <span className="truncate">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div>
              <h2 className="font-display text-lg sm:text-2xl text-surface-900 mb-4">Similar Cars</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {related.map(c => <CarCard key={c.id} car={c} />)}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}