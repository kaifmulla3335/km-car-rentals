import { Star } from 'lucide-react'
export default function StarRating({ rating, reviews, size = 14 }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1,2,3,4,5].map(i => (
          <Star key={i} size={size}
            className={i <= Math.round(rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-surface-200 text-surface-200'}
          />
        ))}
      </div>
      <span className="text-xs font-medium text-surface-700">{rating}</span>
      {reviews !== undefined && <span className="text-xs text-surface-400">({reviews})</span>}
    </div>
  )
}
