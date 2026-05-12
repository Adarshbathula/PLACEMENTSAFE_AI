import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../api/client'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ScanResultCard from '../components/scanner/ScanResultCard'
import { badgeTone, formatDate } from '../utils/formatters'

export default function ReportsPage() {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)

  const loadHistory = async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/scans/history')
      setHistory(data)
      setSelected(data[0] || null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadHistory()
  }, [])

  const saveReport = async (scanId) => {
    try {
      await api.post(`/reports/${scanId}/save`)
      toast.success('Report saved')
      loadHistory()
    } catch {
      toast.error('Unable to save report')
    }
  }

  const downloadPdf = async (scanId) => {
    try {
      const response = await api.get(`/reports/${scanId}/pdf`, { responseType: 'blob' })
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `placementsafe-report-${scanId}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      toast.success('PDF downloaded')
    } catch {
      toast.error('Unable to download PDF')
    }
  }

  const deleteScan = async (scanId) => {
    try {
      await api.delete(`/scans/history/${scanId}`)
      toast.success('Scan deleted')
      loadHistory()
    } catch {
      toast.error('Unable to delete scan')
    }
  }

  if (loading) return <LoadingSpinner label="Loading reports and history..." />

  return (
    <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
      <Card className="max-h-[80vh] overflow-y-auto">
        <div className="mb-6">
          <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Module 9 + 10</div>
          <h1 className="mt-2 text-3xl font-bold text-white">History & Reports</h1>
          <p className="mt-3 text-sm text-slate-400">View saved scans, download PDF reports, and manage your placement scam investigation history.</p>
        </div>
        <div className="space-y-4">
          {history.map((item) => (
            <div key={item.id} className={`rounded-3xl border p-4 transition ${selected?.id === item.id ? 'border-brand-400/40 bg-brand-500/10' : 'border-white/10 bg-slate-900/50'}`}>
              <button className="w-full text-left" onClick={() => setSelected(item)}>
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.25em] text-slate-500">{item.scan_type}</div>
                    <div className="text-lg font-semibold text-white">{item.input_data.company_name || item.input_data.subject || item.input_data.title || item.input_data.url || item.input_data.source || 'Scan Record'}</div>
                    <div className="mt-1 text-xs text-slate-500">{formatDate(item.created_at)}</div>
                  </div>
                  <div className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${badgeTone(item.result.prediction)}`}>{item.result.prediction}</div>
                </div>
              </button>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="secondary" onClick={() => saveReport(item.id)}>Save Report</Button>
                <Button variant="secondary" onClick={() => downloadPdf(item.id)}>Download PDF</Button>
                <Button variant="danger" onClick={() => deleteScan(item.id)}>Delete</Button>
              </div>
            </div>
          ))}
          {!history.length ? <div className="text-sm text-slate-400">No history found. Start scanning opportunities to build your report archive.</div> : null}
        </div>
      </Card>

      <div>
        {selected ? <ScanResultCard result={selected.result} /> : <Card>Select a scan to preview its report summary.</Card>}
      </div>
    </div>
  )
}
