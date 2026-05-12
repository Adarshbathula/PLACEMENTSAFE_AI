import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/client'
import { useAuth } from '../context/AuthContext'
import Button from '../components/common/Button'
import Card from '../components/common/Card'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/auth/login', form)
      login(data)
      toast.success('Welcome back to PlacementSafe AI')
      navigate('/app/dashboard')
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Secure Access</div>
          <h1 className="mt-3 text-3xl font-bold text-white">Login to PlacementSafe AI</h1>
          <p className="mt-3 text-sm text-slate-400">Continue monitoring jobs, messages, emails, and scam reports.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          <Button className="w-full" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</Button>
        </form>
        <div className="mt-6 flex items-center justify-between text-sm">
          <Link to="/forgot-password" className="text-brand-300 hover:text-brand-200">Forgot Password?</Link>
          <Link to="/register" className="text-slate-300 hover:text-white">Create account</Link>
        </div>
      </Card>
    </div>
  )
}
