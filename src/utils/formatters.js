/**
 * src/utils/formatters.js
 * Reusable formatting utilities used across the app.
 */

/** Format number to INR currency string: 1200 → "₹1,200" */
export const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)

/** Format date to DD MMM YYYY */
export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })

/** Calculate days between two date strings (min 1) */
export const calcDays = (from, to) => {
  if (!from || !to) return 0
  const diff = (new Date(to) - new Date(from)) / (1000 * 60 * 60 * 24)
  return Math.max(1, Math.round(diff))
}

/** Truncate string to N characters */
export const truncate = (str, n = 100) =>
  str.length > n ? str.slice(0, n) + '…' : str

/** Convert rating float to star string: 4.7 → "★★★★☆" */
export const ratingToStars = (rating) => {
  const full  = Math.floor(rating)
  const half  = rating - full >= 0.5 ? 1 : 0
  const empty = 5 - full - half
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty)
}

/** Today's date as YYYY-MM-DD string */
export const todayStr = () => new Date().toISOString().split('T')[0]

/** Tomorrow's date as YYYY-MM-DD string */
export const tomorrowStr = () => {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().split('T')[0]
}

/** Get date N days from today as YYYY-MM-DD */
export const daysFromToday = (n) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toISOString().split('T')[0]
}
