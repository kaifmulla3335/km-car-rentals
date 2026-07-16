/**
 * src/services/authService.js
 * ─────────────────────────────────────────────────────────────
 * Auth API calls — currently returns mock data.
 * When Spring Boot backend is ready, just uncomment the api calls.
 * ─────────────────────────────────────────────────────────────
 */

import api from './api'

const authService = {
  /**
   * Register new user
   * Backend: POST /api/auth/register
   */
  register: async (data) => {
    // TODO: return api.post('/auth/register', data)
    throw new Error('Backend not connected. Using localStorage auth.')
  },

  /**
   * Login
   * Backend: POST /api/auth/login → { token, user }
   */
  login: async ({ email, password }) => {
    // TODO: return api.post('/auth/login', { email, password })
    throw new Error('Backend not connected. Using localStorage auth.')
  },

  /**
   * Logout (invalidate token server-side)
   * Backend: POST /api/auth/logout
   */
  logout: async () => {
    // TODO: return api.post('/auth/logout')
  },

  /**
   * Get current user profile
   * Backend: GET /api/auth/me
   */
  getMe: async () => {
    // TODO: return api.get('/auth/me')
  },

  /**
   * Update profile
   * Backend: PUT /api/auth/profile
   */
  updateProfile: async (data) => {
    // TODO: return api.put('/auth/profile', data)
  },

  /**
   * Change password
   * Backend: PUT /api/auth/change-password
   */
  changePassword: async ({ currentPassword, newPassword }) => {
    // TODO: return api.put('/auth/change-password', { currentPassword, newPassword })
  },
}

export default authService
