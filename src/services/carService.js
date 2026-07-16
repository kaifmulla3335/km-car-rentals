/**
 * src/services/carService.js
 * Always reads from localStorage first (admin-managed cars),
 * falls back to default cars.js data.
 * When Spring Boot backend is ready — uncomment api calls.
 */

import api from './api'
import { cars as defaultCars, getCarById as getDefaultCarById } from '../data/cars'

const ADMIN_CARS_KEY = 'km_admin_cars'

// ── Helper: get current car list (localStorage > default) ────
const getActiveCars = () => {
  try {
    const stored = localStorage.getItem(ADMIN_CARS_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch {}
  return defaultCars
}

const getActiveCarById = (id) =>
  getActiveCars().find(c => c.id === Number(id))

// ─────────────────────────────────────────────────────────────
const carService = {

  getAllCars: async (filters = {}) => {
    // TODO: return api.get('/cars', { params: filters })
    await new Promise(r => setTimeout(r, 300))
    return { data: getActiveCars(), total: getActiveCars().length }
  },

  getCarById: async (id) => {
    // TODO: return api.get(`/cars/${id}`)
    await new Promise(r => setTimeout(r, 200))
    const car = getActiveCarById(id)
    if (!car) throw new Error('Car not found')
    return car
  },

  getFeaturedCars: async () => {
    // TODO: return api.get('/cars/featured')
    await new Promise(r => setTimeout(r, 200))
    return getActiveCars().filter(c => c.badge === 'popular').slice(0, 6)
  },

  checkAvailability: async (carId, from, to) => {
    // TODO: return api.get(`/cars/${carId}/availability`, { params: { from, to } })
    await new Promise(r => setTimeout(r, 200))
    const car = getActiveCarById(carId)
    return { available: car?.available ?? false }
  },

  getRelatedCars: async (carId, limit = 3) => {
    // TODO: return api.get(`/cars/${carId}/related`, { params: { limit } })
    const car = getActiveCarById(carId)
    return getActiveCars()
      .filter(c => c.category === car?.category && c.id !== Number(carId))
      .slice(0, limit)
  },
}

export default carService