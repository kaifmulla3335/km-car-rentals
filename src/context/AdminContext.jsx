/**
 * src/context/AdminContext.jsx
 * Admin auth — hardcoded credentials for frontend demo.
 * Backend ready: swap localStorage check with API call in adminService.js
 */
import { createContext, useContext, useState, useEffect } from 'react'

const AdminContext = createContext(null)

const ADMIN_CREDENTIALS = { email: 'admin@kmrentals.in', password: 'admin123' }
const STORAGE_KEY = 'km_admin_session'

export function AdminProvider({ children }) {
  const [admin, setAdmin] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setAdmin(JSON.parse(stored))
    } catch { localStorage.removeItem(STORAGE_KEY) }
    finally { setLoading(false) }
  }, [])

  const adminLogin = async ({ email, password }) => {
    await new Promise(r => setTimeout(r, 600))
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      const adminUser = { email, name: 'Admin', role: 'admin' }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(adminUser))
      setAdmin(adminUser)
      return { success: true }
    }
    return { success: false, error: 'Invalid admin credentials' }
  }

  const adminLogout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setAdmin(null)
  }

  return (
    <AdminContext.Provider value={{ admin, loading, isAdmin: !!admin, adminLogin, adminLogout }}>
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const ctx = useContext(AdminContext)
  if (!ctx) throw new Error('useAdmin must be inside AdminProvider')
  return ctx
}
