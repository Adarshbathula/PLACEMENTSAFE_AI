import { useState } from 'react'
import toast from 'react-hot-toast'
import api from '../api/client'
import { useAuth } from '../context/AuthContext'
import Button from '../components/common/Button'
import Card from '../components/common/Card'

export default function ProfilePage() {
  const { user, setUser } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [loading, setLoading] = useState(false)

  const saveProfile = async () => {
    setLoading(true)
    try {
      const { data } = await api.put('/auth/profile', { name })
      setUser(data)
      toast.success('Profile updated')
    } catch {
      toast.error('Unable to update profile')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl space-y-6">
      <Card>
        <div className="mb-6">
          <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Profile</div>
          <h1 className="mt-2 text-3xl font-bold text-white">Your account profile</h1>
          <p className="mt-3 text-sm text-slate-400">Manage your identity used in generated reports and personalized dashboard cards.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="label">Full Name</label>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="label">Email</label>
            <input className="input" value={user?.email || ''} disabled />
          </div>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <Button onClick={saveProfile} disabled={loading}>{loading ? 'Saving...' : 'Save Profile'}</Button>
          <div className="text-sm text-slate-500">Member since {user?.created_at ? new Date(user.created_at).toLocaleDateString() : '-'}</div>
        </div>
      </Card>
    </div>
  )
}
