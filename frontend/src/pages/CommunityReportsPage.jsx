import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../api/client'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import { formatDate } from '../utils/formatters'

const initialForm = { title: '', description: '', scam_type: '', source: '' }

export default function CommunityReportsPage() {
  const [form, setForm] = useState(initialForm)
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(false)

  const loadReports = async () => {
    const { data } = await api.get('/community/reports')
    setReports(data)
  }

  useEffect(() => {
    loadReports()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/community/report', form)
      toast.success('Community report submitted')
      setForm(initialForm)
      loadReports()
    } catch {
      toast.error('Unable to submit report')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <Card>
        <div className="mb-6">
          <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Community Intelligence</div>
          <h1 className="mt-2 text-3xl font-bold text-white">Report scams to help other students</h1>
          <p className="mt-3 text-sm text-slate-400">Create a collaborative feed of scam patterns for campus communities, TPO cells, and student groups.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Title</label>
            <input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div>
            <label className="label">Scam Type</label>
            <input className="input" required value={form.scam_type} onChange={(e) => setForm({ ...form, scam_type: e.target.value })} placeholder="Fake internship / Telegram scam / Scholarship fraud" />
          </div>
          <div>
            <label className="label">Source</label>
            <input className="input" required value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} placeholder="WhatsApp, Telegram, Email, Unknown" />
          </div>
          <div>
            <label className="label">Description</label>
            <textarea className="input min-h-44" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <Button type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Submit Community Report'}</Button>
        </form>
      </Card>
      <Card>
        <div className="mb-6">
          <div className="text-sm text-slate-400">Recent public reports</div>
          <h2 className="text-2xl font-bold text-white">Community scam wall</h2>
        </div>
        <div className="space-y-4">
          {reports.map((report) => (
            <div key={report.id} className="rounded-3xl border border-white/10 bg-slate-900/50 p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="text-lg font-semibold text-white">{report.title}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.25em] text-brand-300">{report.scam_type}</div>
                </div>
                <div className="text-xs text-slate-500">{formatDate(report.created_at)}</div>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-300">{report.description}</p>
              <div className="mt-4 text-xs text-slate-500">Source: {report.source} · Reported by {report.reporter_name}</div>
            </div>
          ))}
          {!reports.length ? <div className="text-sm text-slate-400">No community reports yet.</div> : null}
        </div>
      </Card>
    </div>
  )
}
