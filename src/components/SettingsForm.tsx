import { useState, useEffect } from 'react'
import './SettingsForm.css'

interface FormData {
  displayName: string
  email: string
  theme: 'light' | 'dark' | 'system'
  notifications: boolean
}

interface FormErrors {
  displayName?: string
  email?: string
}

const STORAGE_KEY = 'profileSettings'

const SettingsForm = () => {
  const [formData, setFormData] = useState<FormData>({
    displayName: '',
    email: '',
    theme: 'system',
    notifications: true,
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [successMessage, setSuccessMessage] = useState('')

  // Load settings from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setFormData(parsed)
      } catch (e) {
        console.error('Failed to parse saved settings:', e)
      }
    }
  }, [])

  // Validate email format
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Validate form data
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.displayName.trim()) {
      newErrors.displayName = 'Display name is required.'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Email format is invalid.'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      // Save to localStorage
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData))

      // Show success message
      setSuccessMessage('Settings saved successfully!')

      // Clear success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage('')
      }, 3000)
    }
  }

  // Handle input changes
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, type, value, checked } = e.target as HTMLInputElement

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))

    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }))
    }
  }

  return (
    <div className="settings-container">
      <div className="settings-card">
        <h1>Profile Settings</h1>

        {successMessage && (
          <div className="success-message" role="status" aria-live="polite">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="settings-form">
          <fieldset className="form-fieldset">
            <legend className="sr-only">Profile Information</legend>

            {/* Display Name Field */}
            <div className="form-group">
              <label htmlFor="displayName" className="form-label">
                Display Name <span className="required-indicator">*</span>
              </label>
              <input
                id="displayName"
                type="text"
                name="displayName"
                value={formData.displayName}
                onChange={handleInputChange}
                className={`form-input ${errors.displayName ? 'input-error' : ''}`}
                placeholder="Enter your display name"
                aria-describedby={errors.displayName ? 'displayName-error' : undefined}
              />
              {errors.displayName && (
                <div id="displayName-error" className="error-message">
                  {errors.displayName}
                </div>
              )}
            </div>

            {/* Email Field */}
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email <span className="required-indicator">*</span>
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`form-input ${errors.email ? 'input-error' : ''}`}
                placeholder="Enter your email address"
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <div id="email-error" className="error-message">
                  {errors.email}
                </div>
              )}
            </div>

            {/* Theme Field */}
            <div className="form-group">
              <label htmlFor="theme" className="form-label">
                Theme
              </label>
              <select
                id="theme"
                name="theme"
                value={formData.theme}
                onChange={handleInputChange}
                className="form-select"
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="system">System</option>
              </select>
            </div>

            {/* Notifications Field */}
            <div className="form-group checkbox-group">
              <label htmlFor="notifications" className="checkbox-label">
                <input
                  id="notifications"
                  type="checkbox"
                  name="notifications"
                  checked={formData.notifications}
                  onChange={handleInputChange}
                  className="form-checkbox"
                />
                <span className="checkbox-text">Enable notifications</span>
              </label>
            </div>
          </fieldset>

          {/* Submit Button */}
          <div className="form-actions">
            <button type="submit" className="btn-submit">
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default SettingsForm
