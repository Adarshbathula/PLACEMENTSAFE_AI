import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import api from '../api/client'
import Button from '../components/common/Button'
import Card from '../components/common/Card'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/auth/forgot-password', { email })
      setResponse(data)
      toast.success('Reset request submitted')
    } catch {
      toast.error('Unable to process request')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <Card className="w-full max-w-lg">
        <div className="mb-6 text-center">
          <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Password Recovery</div>
          <h1 className="mt-3 text-3xl font-bold text-white">Forgot your password?</h1>
          <p className="mt-3 text-sm text-slate-400">In development mode, the backend returns a reset token for demo purposes.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Registered email</label>
            <input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <Button className="w-full" disabled={loading}>{loading ? 'Sending...' : 'Send reset request'}</Button>
        </form>
        {response ? (
          <div className="mt-6 rounded-3xl border border-brand-400/20 bg-brand-500/10 p-4 text-sm text-slate-200">
            <div>{response.message}</div>
            {response.dev_reset_token ? <div className="mt-3 break-all text-xs text-brand-200">Dev token: {response.dev_reset_token}</div> : null}
          </div>
        ) : null}
        <div className="mt-6 text-center text-sm text-slate-400">
          <Link to="/login" className="text-brand-300 hover:text-brand-200">Back to login</Link>
        </div>
      </Card>
    </div>
  )
}
