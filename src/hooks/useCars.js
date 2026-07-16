/**
 * src/hooks/useCars.js
 * Fetches car data through carService.
 * When backend is ready — only carService changes, this hook stays the same.
 */

import { useState, useEffect, useCallback } from 'react'
import carService from '../services/carService'

export function useCars(filters = {}) {
  const [cars, setCars]       = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  const fetch = useCallback(async () => {
    setLoading(true); setError(null)
    try {
      const { data } = await carService.getAllCars(filters)
      setCars(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [JSON.stringify(filters)])

  useEffect(() => { fetch() }, [fetch])

  return { cars, loading, error, refetch: fetch }
}

export function useCarById(id) {
  const [car, setCar]         = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    if (!id) return
    setLoading(true); setError(null)
    carService.getCarById(id)
      .then(setCar)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  return { car, loading, error }
}
