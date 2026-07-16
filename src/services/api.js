/**
 * src/services/api.js
 * ─────────────────────────────────────────────────────────────
 * Axios base instance shared by all services.
 * Automatically attaches JWT Bearer token from localStorage.
 * Handles 401 → auto logout.
 *
 * When Spring Boot backend is ready:
 *   1. Set VITE_API_BASE_URL in .env
 *   2. Services will work without any other changes.
 * ─────────────────────────────────────────────────────────────
 */

import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

// ── Request interceptor: attach JWT ──────────────────────────
api.interceptors.request.use(
  (config) => {
    const user = localStorage.getItem('km_auth_user')
    if (user) {
      const { token } = JSON.parse(user)
      if (token) config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// ── Response interceptor: handle errors globally ─────────────
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status

    if (status === 401) {
      // Token expired → force logout
      localStorage.removeItem('km_auth_user')
      window.location.href = '/login'
    }

    const message =
      error.response?.data?.message ||
      error.response?.data?.error   ||
      error.message                  ||
      'Something went wrong. Please try again.'

    return Promise.reject(new Error(message))
  }
)

export default api
