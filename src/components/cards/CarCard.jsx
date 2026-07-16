import { Link } from 'react-router-dom'
import { Heart, Users, Fuel, Settings, Star } from 'lucide-react'
import { useWishlist } from '../../context/WishlistContext'
import { formatINR } from '../../utils/formatters'
import Badge from '../common/Badge'
import clsx from 'clsx'

export default function CarCard({ car }) {
  const { isWishlisted, toggleWishlist } = useWishlist()
  const wishlisted = isWishlisted(car.id)

  return (
    <div className="card group hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
      {/* Image */}
      <div className="relative h-48 bg-surface-100 overflow-hidden">
        <img
          src={car.image} alt={car.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

        {car.badge && (
          <div className="absolute top-3 left-3">
            <Badge variant={car.badge}>
              {car.badge === 'popular' ? '🔥 Popular' : car.badge === 'new' ? '✨ New' : '💎 Luxury'}
            </Badge>
          </div>
        )}

        <button
          onClick={e => { e.preventDefault(); toggleWishlist(car) }}
          className={clsx(
            'absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-sm',
            wishlisted
              ? 'bg-red-500 text-white'
              : 'bg-white text-surface-500 hover:text-red-500'
          )}
        >
          <Heart size={14} className={wishlisted ? 'fill-current' : ''} />
        </button>

        {!car.available && (
          <div className="absolute inset-0 bg-surface-900/50 flex items-center justify-center">
            <span className="bg-red-100 text-red-700 text-xs font-semibold px-3 py-1.5 rounded-lg">Not Available</span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-display font-normal text-base text-surface-900 leading-tight">{car.name}</h3>
            <p className="text-xs text-surface-400 mt-0.5">{car.category}</p>
          </div>
          <div className="text-right flex-shrink-0 ml-2">
            <p className="text-lg font-bold text-primary-600">{formatINR(car.pricePerDay)}</p>
            <p className="text-[10px] text-surface-400">/day</p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[1,2,3,4,5].map(i => (
              <Star key={i} size={11}
                className={i <= Math.round(car.rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-surface-200 text-surface-200'}
              />
            ))}
          </div>
          <span className="text-xs font-medium text-surface-700">{car.rating}</span>
          <span className="text-xs text-surface-400">({car.reviews})</span>
        </div>

        {/* Specs */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {[
            { Icon: Users,    text: `${car.seats} seats`    },
            { Icon: Fuel,     text: car.fuelType            },
            { Icon: Settings, text: car.transmission        },
          ].map(({ Icon, text }) => (
            <span key={text} className="flex items-center gap-1 text-[11px] text-surface-500 bg-surface-100 px-2 py-1 rounded-md">
              <Icon size={10} />{text}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-auto">
          <Link to={`/cars/${car.id}`} className="btn-secondary flex-1 text-xs py-2.5">View Details</Link>
          {car.available ? (
            <Link to={`/booking/${car.id}`} className="btn-primary flex-1 text-xs py-2.5">Book Now</Link>
          ) : (
            <button disabled className="btn-primary flex-1 text-xs py-2.5 opacity-50 cursor-not-allowed">Unavailable</button>
          )}
        </div>
      </div>
    </div>
  )
}
