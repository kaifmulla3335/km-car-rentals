import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import { useWishlist } from '../../context/WishlistContext'
import CarCard from '../../components/cards/CarCard'
import EmptyState from '../../components/common/EmptyState'

export default function Wishlist() {
  const { wishlist, clearWishlist, count } = useWishlist()

  return (
    <>
      <Helmet><title>Wishlist — KM Car Rentals</title></Helmet>
      <div className="page-wrapper">
        <div className="container-app">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="section-eyebrow">Saved Cars</p>
              <h1 className="section-title">Your <span className="text-gradient">Wishlist</span></h1>
            </div>
            {count > 0 && (
              <button onClick={clearWishlist} className="btn-ghost text-red-500 hover:bg-red-50 ">
                <Trash2 size={16} /> Clear All
              </button>
            )}
          </div>

          {count === 0 ? (
            <EmptyState
              icon="❤️"
              title="Your wishlist is empty"
              description="Browse our fleet and save the cars you love."
              action={<Link to="/cars" className="btn-primary">Browse Fleet</Link>}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
              {wishlist.map(car => <CarCard key={car.id} car={car} />)}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
