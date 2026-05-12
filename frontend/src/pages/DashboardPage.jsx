import { useEffect, useState } from 'react'
import { AlertTriangle, CheckCircle2, FileText, ShieldAlert, TrendingUp } from 'lucide-react'
import api from '../api/client'
import Card from '../components/common/Card'
import LoadingSpinner from '../components/common/LoadingSpinner'
import StatCard from '../components/common/StatCard'
import ActivityChart from '../components/charts/ActivityChart'
import RiskTrendChart from '../components/charts/RiskTrendChart'
import { badgeTone, formatDate } from '../utils/formatters'

export default function DashboardPage() {
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const { data } = await api.get('/dashboard/summary')
        setSummary(data)
      } finally {
        setLoading(false)
      }
    }
    fetchSummary()
  }, [])

  if (loading) return <LoadingSpinner label="Building analytics dashboard..." />

  const stats = summary?.stats || {}

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Dashboard</div>
          <h1 className="mt-2 text-4xl font-bold text-white">Placement fraud intelligence center</h1>
          <p className="mt-3 max-w-3xl text-slate-400">Track total scans, suspicious opportunities, recent analyses, and monthly risk patterns across jobs, emails, URLs, and scholarship leads.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total jobs checked" value={stats.total_scans || 0} helper="All scan types combined" icon={TrendingUp} />
        <StatCard label="Scam jobs detected" value={stats.scam_detected || 0} helper="High-risk opportunities flagged" icon={ShieldAlert} />
        <StatCard label="Safe opportunities" value={stats.safe_opportunities || 0} helper="Genuine predictions" icon={CheckCircle2} />
        <StatCard label="Suspicious" value={stats.suspicious || 0} helper="Requires manual verification" icon={AlertTriangle} />
        <StatCard label="Saved reports" value={stats.saved_reports || 0} helper="Exportable investigation summaries" icon={FileText} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <div className="mb-5">
            <div className="text-sm text-slate-400">Monthly activity</div>
            <h2 className="text-2xl font-bold text-white">Scans over time</h2>
          </div>
          <ActivityChart data={summary?.activity || []} />
        </Card>
        <Card>
          <div className="mb-5">
            <div className="text-sm text-slate-400">Risk trends</div>
            <h2 className="text-2xl font-bold text-white">Average module risk score</h2>
          </div>
          <RiskTrendChart data={summary?.risk_trends || []} />
        </Card>
      </div>

      <Card>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="text-sm text-slate-400">Recent scans</div>
            <h2 className="text-2xl font-bold text-white">Latest investigation history</h2>
          </div>
        </div>
        <div className="space-y-4">
          {(summary?.recent_scans || []).map((item) => (
            <div key={item.id} className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/50 p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-sm text-slate-500">{item.scan_type.toUpperCase()}</div>
                <div className="text-lg font-semibold text-white">{item.company_or_subject}</div>
                <div className="text-xs text-slate-500">{formatDate(item.created_at)}</div>
              </div>
              <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${badgeTone(item.prediction)}`}>
                {item.prediction}
              </span>
            </div>
          ))}
          {!summary?.recent_scans?.length ? <div className="text-sm text-slate-400">No scans yet. Start by checking a job, message, email, or company.</div> : null}
        </div>
      </Card>
    </div>
  )
}
