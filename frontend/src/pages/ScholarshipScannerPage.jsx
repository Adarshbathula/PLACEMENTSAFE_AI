import { useState } from 'react'
import toast from 'react-hot-toast'
import api from '../api/client'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ScanResultCard from '../components/scanner/ScanResultCard'

export default function ScholarshipScannerPage() {
  const [form, setForm] = useState({ title: '', message_or_url: '' })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/scans/scholarship', form)
      setResult(data.result)
      toast.success('Scholarship item scanned')
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Unable to scan scholarship message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <Card>
        <div className="mb-6">
          <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Module 6</div>
          <h1 className="mt-2 text-3xl font-bold text-white">Scholarship / Fellowship Scam Detector</h1>
          <p className="mt-3 text-sm text-slate-400">Detect processing charges, fake university links, phishing attempts, and suspicious scholarship wording.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Title</label>
            <input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div>
            <label className="label">Message or URL</label>
            <textarea className="input min-h-56" required value={form.message_or_url} onChange={(e) => setForm({ ...form, message_or_url: e.target.value })} />
          </div>
          <div className="flex gap-3">
            <Button type="submit" disabled={loading}>{loading ? 'Analyzing...' : 'Check Scholarship'}</Button>
            <Button type="button" variant="secondary" onClick={() => setForm({ title: 'Merit Scholarship', message_or_url: 'Claim your scholarship amount now by paying ₹999 processing charge. Last date today only.' })}>Load Demo</Button>
          </div>
        </form>
      </Card>
      <div>
        {loading ? <Card><LoadingSpinner label="Checking scholarship legitimacy..." /></Card> : <ScanResultCard result={result} />}
      </div>
    </div>
  )
}
