/**
 * src/utils/validators.js
 * Form validation for Login and Register pages
 */

// Email regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Phone regex (Indian — 10 digits, optional +91)
const PHONE_REGEX = /^(\+91[-\s]?)?[6-9]\d{9}$/

// Password: min 8 chars, at least 1 letter + 1 number
const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/

// Name: only letters + spaces, min 2 chars
const NAME_REGEX = /^[a-zA-Z\s]{2,50}$/

// ── Login form ───────────────────────────────────────────────
export function validateLoginForm({ email, password }) {
  const errors = {}

  if (!email.trim()) {
    errors.email = 'Email is required'
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Please enter a valid email address'
  }

  if (!password) {
    errors.password = 'Password is required'
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }

  return { valid: Object.keys(errors).length === 0, errors }
}

// ── Register form ────────────────────────────────────────────
export function validateRegisterForm({ name, email, phone, password, confirm }) {
  const errors = {}

  // Name
  if (!name.trim()) {
    errors.name = 'Full name is required'
  } else if (!NAME_REGEX.test(name.trim())) {
    errors.name = 'Name should only contain letters (min 2 characters)'
  }

  // Email
  if (!email.trim()) {
    errors.email = 'Email is required'
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Please enter a valid email address'
  }

  // Phone (optional but validate if provided)
  if (phone && phone.trim()) {
    if (!PHONE_REGEX.test(phone.trim().replace(/\s/g, ''))) {
      errors.phone = 'Enter a valid 10-digit Indian mobile number'
    }
  }

  // Password
  if (!password) {
    errors.password = 'Password is required'
  } else if (password.length < 8) {
    errors.password = 'Password must be at least 8 characters'
  } else if (!PASSWORD_REGEX.test(password)) {
    errors.password = 'Password must contain at least one letter and one number'
  }

  // Confirm password
  if (!confirm) {
    errors.confirm = 'Please confirm your password'
  } else if (confirm !== password) {
    errors.confirm = 'Passwords do not match'
  }

  return { valid: Object.keys(errors).length === 0, errors }
}

// ── Booking date validation ─────────────────────────────────
export function validateBookingDates(pickupDate, returnDate) {
  const errors = {}

  if (!pickupDate) {
    errors.pickupDate = 'Pickup date is required'
  }

  if (!returnDate) {
    errors.returnDate = 'Return date is required'
  }

  if (pickupDate && returnDate) {
    const pickup = new Date(pickupDate)
    const drop = new Date(returnDate)

    if (drop <= pickup) {
      errors.returnDate = 'Return date must be after pickup date'
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}