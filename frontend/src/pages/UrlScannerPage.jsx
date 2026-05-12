import { useState } from 'react'
import toast from 'react-hot-toast'
import api from '../api/client'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ScanResultCard from '../components/scanner/ScanResultCard'

export default function UrlScannerPage() {
  const [form, setForm] = useState({ url: '', context: '' })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/scans/url', form)
      setResult(data.result)
      toast.success('URL scanned successfully')
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Unable to scan URL')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <Card>
        <div className="mb-6">
          <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Bonus Module</div>
          <h1 className="mt-2 text-3xl font-bold text-white">Browser URL Scanner</h1>
          <p className="mt-3 text-sm text-slate-400">Paste suspicious job links, resume upload pages, or offer URLs to detect risky domains, suspicious TLDs, and phishing-style links.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">URL</label>
            <input className="input" required value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} />
          </div>
          <div>
            <label className="label">Context (optional)</label>
            <textarea className="input min-h-40" value={form.context} onChange={(e) => setForm({ ...form, context: e.target.value })} placeholder="Paste the surrounding message or resume upload prompt" />
          </div>
          <div className="flex gap-3">
            <Button type="submit" disabled={loading}>{loading ? 'Analyzing...' : 'Scan URL'}</Button>
            <Button type="button" variant="secondary" onClick={() => setForm({ url: 'http://amazon-career-confirmation.xyz/login', context: 'Upload resume and pay verification fee to continue.' })}>Load Demo</Button>
          </div>
        </form>
      </Card>
      <div>
        {loading ? <Card><LoadingSpinner label="Analyzing domain risk and phishing indicators..." /></Card> : <ScanResultCard result={result} />}
      </div>
    </div>
  )
}
