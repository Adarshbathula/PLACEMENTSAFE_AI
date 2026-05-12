import { useState } from 'react'
import toast from 'react-hot-toast'
import api from '../api/client'
import { useAuth } from '../context/AuthContext'
import Button from '../components/common/Button'
import Card from '../components/common/Card'

export default function SettingsPage() {
  const { user, setUser } = useAuth()
  const [language, setLanguage] = useState(user?.language || 'en')
  const [loading, setLoading] = useState(false)

  const saveSettings = async () => {
    setLoading(true)
    try {
      const { data } = await api.put('/auth/profile', { language })
      setUser(data)
      toast.success('Settings updated')
    } catch {
      toast.error('Unable to save settings')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl space-y-6">
      <Card>
        <div className="mb-6">
          <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Settings</div>
          <h1 className="mt-2 text-3xl font-bold text-white">Personalization & preferences</h1>
          <p className="mt-3 text-sm text-slate-400">Enable multi-language support for UI labels and personalize the dashboard experience.</p>
        </div>
        <div className="space-y-4">
          <div>
            <label className="label">Preferred language</label>
            <select className="input" value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="te">Telugu</option>
            </select>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-300">
            Bonus features available in this project: voice assistant, Chrome extension, community scam reports, URL scanner, resume phishing detector support via context scanning, and AI chat assistant.
          </div>
          <Button onClick={saveSettings} disabled={loading}>{loading ? 'Saving...' : 'Save Settings'}</Button>
        </div>
      </Card>
    </div>
  )
}
