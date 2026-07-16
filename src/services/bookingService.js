/**
 * src/services/bookingService.js
 * Backend: POST /api/bookings, GET /api/bookings/user/:id, etc.
 */

import api from './api'

const bookingService = {
  createBooking: async (payload) => {
    // TODO: return api.post('/bookings', payload)
    throw new Error('Backend not connected')
  },

  getUserBookings: async (userId) => {
    // TODO: return api.get(`/bookings/user/${userId}`)
  },

  getBookingById: async (id) => {
    // TODO: return api.get(`/bookings/${id}`)
  },

  cancelBooking: async (id) => {
    // TODO: return api.put(`/bookings/${id}/cancel`)
  },
}

export default bookingService
