/**
 * src/context/WishlistContext.jsx
 * ─────────────────────────────────────────────────────────────
 * Manages wishlist state.
 * Persists to localStorage. Exposes count for navbar badge.
 * ─────────────────────────────────────────────────────────────
 */

import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'

const WishlistContext = createContext(null)
const STORAGE_KEY = 'km_wishlist'

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([])

  // Hydrate
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setWishlist(JSON.parse(stored))
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [])

  // Persist on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist))
  }, [wishlist])

  const isWishlisted = useCallback(
    (carId) => wishlist.some(c => c.id === carId),
    [wishlist]
  )

  const toggleWishlist = useCallback((car) => {
    setWishlist(prev => {
      if (prev.some(c => c.id === car.id)) {
        toast('Removed from wishlist', { icon: '💔' })
        return prev.filter(c => c.id !== car.id)
      } else {
        toast.success('Added to wishlist ❤️')
        return [...prev, car]
      }
    })
  }, [])

  const clearWishlist = useCallback(() => {
    setWishlist([])
    localStorage.removeItem(STORAGE_KEY)
    toast.success('Wishlist cleared')
  }, [])

  return (
    <WishlistContext.Provider value={{ wishlist, isWishlisted, toggleWishlist, clearWishlist, count: wishlist.length }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be inside <WishlistProvider>')
  return ctx
}
