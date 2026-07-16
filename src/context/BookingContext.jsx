/**
 * BookingContext.jsx
 * Status flow: pending → confirmed → completed / cancelled
 * Admin approves/rejects, user can cancel pending bookings only.
 */
import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'

const BookingContext = createContext(null)
const BOOKINGS_KEY = 'km_bookings'
const GST_RATE     = 0.18

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    try {
      const s = localStorage.getItem(BOOKINGS_KEY)
      if (s) setBookings(JSON.parse(s))
    } catch { localStorage.removeItem(BOOKINGS_KEY) }
  }, [])

  useEffect(() => {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings))
  }, [bookings])

  const calculatePrice = useCallback((pricePerDay, days, addons = []) => {
    const baseAmount  = pricePerDay * days
    const addonAmount = addons.reduce((sum, a) => sum + a.price * days, 0)
    const subtotal    = baseAmount + addonAmount
    const gst         = subtotal * GST_RATE
    const total       = subtotal + gst
    return { baseAmount, addonAmount, subtotal, gst, total, days, gstRate: GST_RATE }
  }, [])

  // User creates booking → status: "pending" (admin must approve)
  const createBooking = useCallback(async (payload) => {
    await new Promise(r => setTimeout(r, 800))
    const booking = {
      ...payload,
      id:        `KM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      status:    'pending',   // ← always pending first
      createdAt: new Date().toISOString(),
    }
    setBookings(prev => [booking, ...prev])
    toast.success(`Booking request sent! Ref: ${booking.id} — Awaiting admin approval.`)
    return booking
  }, [])

  // Admin: approve → confirmed
  const approveBooking = useCallback((bookingId) => {
    setBookings(prev =>
      prev.map(b => b.id === bookingId ? { ...b, status: 'confirmed', approvedAt: new Date().toISOString() } : b)
    )
    toast.success('Booking approved ✅')
  }, [])

  // Admin: reject → cancelled with reason
  const rejectBooking = useCallback((bookingId, reason = '') => {
    setBookings(prev =>
      prev.map(b => b.id === bookingId ? { ...b, status: 'cancelled', cancelReason: reason, rejectedAt: new Date().toISOString() } : b)
    )
    toast.success('Booking rejected.')
  }, [])

  // User/Admin: cancel confirmed booking
  const cancelBooking = useCallback((bookingId) => {
    setBookings(prev =>
      prev.map(b => b.id === bookingId ? { ...b, status: 'cancelled', cancelledAt: new Date().toISOString() } : b)
    )
    toast.success('Booking cancelled.')
  }, [])

  // Admin: mark as completed
  const completeBooking = useCallback((bookingId) => {
    setBookings(prev =>
      prev.map(b => b.id === bookingId ? { ...b, status: 'completed', completedAt: new Date().toISOString() } : b)
    )
    toast.success('Booking marked as completed.')
  }, [])

  const getUserBookings = useCallback((userId) =>
    bookings.filter(b => b.userId === userId),
  [bookings])

  return (
    <BookingContext.Provider value={{
      bookings, calculatePrice,
      createBooking, approveBooking, rejectBooking,
      cancelBooking, completeBooking, getUserBookings,
      GST_RATE
    }}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be inside BookingProvider')
  return ctx
}