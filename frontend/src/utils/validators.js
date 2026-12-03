export function isValidEmail(email = '') {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export function validateLoginForm({ email = '', password = '' }) {
  const errors = {}

  if (!email.trim()) {
    errors.email = 'Email address is required.'
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!password.trim()) {
    errors.password = 'Password is required.'
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }

  return errors
}

export function validateRegisterForm({
  name = '',
  email = '',
  password = '',
  confirmPassword = '',
}) {
  const errors = validateLoginForm({ email, password })

  if (!name.trim()) {
    errors.name = 'Full name is required.'
  } else if (name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (confirmPassword !== undefined) {
    if (!confirmPassword.trim()) {
      errors.confirmPassword = 'Please confirm your password.'
    } else if (confirmPassword !== password) {
      errors.confirmPassword = 'Passwords do not match.'
    }
  }

  return errors
}
