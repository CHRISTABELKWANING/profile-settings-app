import React, { useEffect, useState } from 'react'
import './settings.css'

type Theme = 'light' | 'dark' | 'system'

interface Settings {
  displayName: string
  email: string
  theme: Theme
  notifications: boolean
}

const STORAGE_KEY = 'profileSettings'

const defaultSettings: Settings = {
  displayName: '',
  email: '',
  theme: 'system',
  notifications: true,
}

export default function SettingsForm({ onClose }: { onClose?: () => void }) {
  const [values, setValues] = useState<Settings>(defaultSettings)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setValues(JSON.parse(raw))
    } catch (e) {
      // ignore
    }
  }, [])

  function handleChange<K extends keyof Settings>(key: K, value: Settings[K]) {
    setValues((s) => ({ ...s, [key]: value }))
    setSaved(false)
  }

  function handleSave(e?: React.FormEvent) {
    e?.preventDefault()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(values))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
    if (onClose) onClose()
  }

  function handleReset() {
    setValues(defaultSettings)
    localStorage.removeItem(STORAGE_KEY)
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  return (
    <form className="settings-form" onSubmit={handleSave}>
      <h3>Profile settings</h3>

      <label>
        Display name
        <input
          type="text"
          value={values.displayName}
          onChange={(e) => handleChange('displayName', e.target.value)}
          placeholder="Your name"
        />
      </label>

      <label>
        Email
        <input
          type="email"
          value={values.email}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder="you@example.com"
        />
      </label>

      <label>
        Theme
        <select
          value={values.theme}
          onChange={(e) => handleChange('theme', e.target.value as Theme)}
        >
          <option value="system">System</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>

      <label className="row">
        <input
          type="checkbox"
          checked={values.notifications}
          onChange={(e) => handleChange('notifications', e.target.checked)}
        />
        Receive email notifications
      </label>

      <div className="actions">
        <button type="submit" className="save">Save</button>
        <button type="button" className="reset" onClick={handleReset}>
          Reset
        </button>
      </div>

      {saved && <div className="saved">Saved ✓</div>}

      <div className="preview">
        <strong>Preview</strong>
        <div className="preview-row">Name: {values.displayName || '—'}</div>
        <div className="preview-row">Email: {values.email || '—'}</div>
        <div className="preview-row">Theme: {values.theme}</div>
        <div className="preview-row">Notifications: {values.notifications ? 'On' : 'Off'}</div>
      </div>
    </form>
  )
}
