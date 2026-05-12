import { useState } from 'react'
import toast from 'react-hot-toast'
import api from '../api/client'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ScanResultCard from '../components/scanner/ScanResultCard'

export default function CompanyAnalyzerPage() {
  const [form, setForm] = useState({ company_name: '', website: '' })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/company/analyze', form)
      setResult(data.result)
      toast.success('Company trust analysis completed')
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Unable to analyze company')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <Card>
        <div className="mb-6">
          <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Module 4</div>
          <h1 className="mt-2 text-3xl font-bold text-white">Company Trust Analyzer</h1>
          <p className="mt-3 text-sm text-slate-400">Check domain age, HTTPS, website response, official-domain alignment, and public legitimacy indicators.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Company Name</label>
            <input className="input" required value={form.company_name} onChange={(e) => setForm({ ...form, company_name: e.target.value })} />
          </div>
          <div>
            <label className="label">Website</label>
            <input className="input" required value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} placeholder="https://company.com" />
          </div>
          <div className="flex gap-3">
            <Button type="submit" disabled={loading}>{loading ? 'Analyzing...' : 'Analyze Trust'}</Button>
            <Button type="button" variant="secondary" onClick={() => setForm({ company_name: 'Amazon', website: 'https://www.amazon.jobs' })}>Load Safe Demo</Button>
            <Button type="button" variant="secondary" onClick={() => setForm({ company_name: 'Amazon', website: 'http://amazon-jobs-offer.xyz' })}>Load Risky Demo</Button>
          </div>
        </form>
      </Card>
      <div>
        {loading ? <Card><LoadingSpinner label="Inspecting company legitimacy and domain intelligence..." /></Card> : <ScanResultCard result={result} />}
      </div>
    </div>
  )
}
