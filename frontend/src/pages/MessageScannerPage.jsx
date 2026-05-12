import { useState } from 'react'
import toast from 'react-hot-toast'
import api from '../api/client'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ScanResultCard from '../components/scanner/ScanResultCard'

export default function MessageScannerPage() {
  const [form, setForm] = useState({ message: '', source: 'WhatsApp' })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/scans/message', form)
      setResult(data.result)
      toast.success('Message scanned successfully')
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Unable to scan message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <Card>
        <div className="mb-6">
          <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Module 2</div>
          <h1 className="mt-2 text-3xl font-bold text-white">WhatsApp / Telegram Scam Checker</h1>
          <p className="mt-3 text-sm text-slate-400">Detect urgency language, payment requests, fake company mentions, suspicious wording, and phishing indicators.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Source</label>
            <select className="input" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })}>
              <option>WhatsApp</option>
              <option>Telegram</option>
            </select>
          </div>
          <div>
            <label className="label">Message Content</label>
            <textarea className="input min-h-56" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={loading}>{loading ? 'Analyzing...' : 'Check Message'}</Button>
            <Button type="button" variant="secondary" onClick={() => setForm({ source: 'WhatsApp', message: 'Congratulations! Pay ₹1500 registration fee for Infosys interview. Limited seats. Reply urgently on Telegram.' })}>Load Demo</Button>
          </div>
        </form>
      </Card>
      <div>
        {loading ? <Card><LoadingSpinner label="Checking fraud language and phishing patterns..." /></Card> : <ScanResultCard result={result} />}
      </div>
    </div>
  )
}
