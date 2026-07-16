/**
 * src/context/AuthContext.jsx
 * ─────────────────────────────────────────────────────────────
 * Manages authentication state across the entire app.
 *
 * Current:  localStorage-based (dummy auth)
 * Future:   Replace localStorage calls with authService.js (Axios + JWT)
 *           The context API shape stays the same — only the service layer changes.
 * ─────────────────────────────────────────────────────────────
 */

import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'

const AuthContext = createContext(null)

const STORAGE_KEY = 'km_auth_user'

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)   // true until storage is hydrated

  // ── Hydrate from localStorage on mount ──────────────────────
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setUser(JSON.parse(stored))
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    } finally {
      setLoading(false)
    }
  }, [])

  // ── Register ─────────────────────────────────────────────────
  // TODO (backend): Replace with authService.register(data) → returns JWT
  const register = useCallback(async ({ name, email, password, phone }) => {
    setLoading(true)
    try {
      // Simulate network delay
      await new Promise(r => setTimeout(r, 800))

      // Validate: email already exists (dummy check)
      const existing = JSON.parse(localStorage.getItem('km_users') || '[]')
      if (existing.find(u => u.email === email)) {
        throw new Error('An account with this email already exists.')
      }

      const newUser = {
        id:        Date.now(),
        name,
        email,
        phone:     phone || '',
        avatar:    `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(name)}`,
        createdAt: new Date().toISOString(),
        role:      'user',
      }

      // Persist user list (simulates DB) and active session
      localStorage.setItem('km_users', JSON.stringify([...existing, { ...newUser, password }]))
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser))
      setUser(newUser)
      toast.success(`Welcome to KM Rentals, ${name}! 🎉`)
      return { success: true }
    } catch (err) {
      toast.error(err.message)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }, [])

  // ── Login ─────────────────────────────────────────────────────
  // TODO (backend): Replace with authService.login(email, password) → JWT
  const login = useCallback(async ({ email, password }) => {
    setLoading(true)
    try {
      await new Promise(r => setTimeout(r, 800))

      const existing = JSON.parse(localStorage.getItem('km_users') || '[]')
      const found    = existing.find(u => u.email === email && u.password === password)

      if (!found) throw new Error('Invalid email or password.')

      const { password: _pw, ...safeUser } = found   // never store password in session
      localStorage.setItem(STORAGE_KEY, JSON.stringify(safeUser))
      setUser(safeUser)
      toast.success(`Welcome back, ${safeUser.name}! 👋`)
      return { success: true }
    } catch (err) {
      toast.error(err.message)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }, [])

  // ── Logout ────────────────────────────────────────────────────
  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
    toast.success('Logged out successfully.')
  }, [])

  // ── Update profile ────────────────────────────────────────────
  // TODO (backend): authService.updateProfile(data)
  const updateProfile = useCallback(async (updates) => {
    const updated = { ...user, ...updates }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    setUser(updated)
    toast.success('Profile updated!')
    return { success: true }
  }, [user])

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    register,
    login,
    logout,
    updateProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// ── Custom hook ───────────────────────────────────────────────
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
