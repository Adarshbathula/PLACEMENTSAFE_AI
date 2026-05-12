import { Mic, ShieldCheck, WandSparkles } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import api from '../api/client'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ScanResultCard from '../components/scanner/ScanResultCard'
import useSpeechScanner from '../hooks/useSpeechScanner'

const initialForm = {
  job_title: '',
  company_name: '',
  job_description: '',
  salary_offered: '',
  employment_type: 'Full-time',
  work_mode: 'Remote',
  company_website_url: '',
  hr_email_id: '',
  contact_number: '',
  platform_source: 'LinkedIn',
  experience_level: 'Fresher',
}

export default function JobScannerPage() {
  const [form, setForm] = useState(initialForm)
  const [result, setResult] = useState(null)
  const [scanId, setScanId] = useState(null)
  const [loading, setLoading] = useState(false)
  const { supported, listening, startListening } = useSpeechScanner()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/scans/job', form)
      setResult(data.result)
      setScanId(data.id)
      toast.success('Job scanned successfully')
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Unable to scan this job')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <Card>
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Module 1</div>
            <h1 className="mt-2 text-3xl font-bold text-white">Job / Internship Scam Detection</h1>
            <p className="mt-3 text-sm text-slate-400">Paste complete opportunity details. The AI combines NLP classification, salary anomaly detection, keyword signals, domain checks, and source trust analysis.</p>
          </div>
          {supported ? (
            <Button
              variant="secondary"
              type="button"
              onClick={() => startListening((text) => setForm((prev) => ({ ...prev, job_description: `${prev.job_description} ${text}`.trim() })))}
            >
              <Mic className="mr-2 h-4 w-4" /> {listening ? 'Listening...' : 'Voice Input'}
            </Button>
          ) : null}
        </div>
        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="label">Job Title</label>
            <input className="input" required value={form.job_title} onChange={(e) => setForm({ ...form, job_title: e.target.value })} />
          </div>
          <div>
            <label className="label">Company Name</label>
            <input className="input" required value={form.company_name} onChange={(e) => setForm({ ...form, company_name: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="label">Job Description</label>
            <textarea className="input min-h-36" required value={form.job_description} onChange={(e) => setForm({ ...form, job_description: e.target.value })} />
          </div>
          <div>
            <label className="label">Salary Offered</label>
            <input className="input" placeholder="e.g. 25 LPA" value={form.salary_offered} onChange={(e) => setForm({ ...form, salary_offered: e.target.value })} />
          </div>
          <div>
            <label className="label">Experience Level</label>
            <input className="input" value={form.experience_level} onChange={(e) => setForm({ ...form, experience_level: e.target.value })} />
          </div>
          <div>
            <label className="label">Employment Type</label>
            <select className="input" value={form.employment_type} onChange={(e) => setForm({ ...form, employment_type: e.target.value })}>
              {['Internship', 'Full-time', 'Part-time', 'Contract', 'Freelance'].map((option) => <option key={option}>{option}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Work Mode</label>
            <select className="input" value={form.work_mode} onChange={(e) => setForm({ ...form, work_mode: e.target.value })}>
              {['Remote', 'Hybrid', 'Onsite'].map((option) => <option key={option}>{option}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Company Website URL</label>
            <input className="input" value={form.company_website_url} onChange={(e) => setForm({ ...form, company_website_url: e.target.value })} />
          </div>
          <div>
            <label className="label">HR Email ID</label>
            <input className="input" type="email" value={form.hr_email_id} onChange={(e) => setForm({ ...form, hr_email_id: e.target.value })} />
          </div>
          <div>
            <label className="label">Contact Number</label>
            <input className="input" value={form.contact_number} onChange={(e) => setForm({ ...form, contact_number: e.target.value })} />
          </div>
          <div>
            <label className="label">Platform Source</label>
            <select className="input" value={form.platform_source} onChange={(e) => setForm({ ...form, platform_source: e.target.value })}>
              {['LinkedIn', 'Naukri', 'Internshala', 'WhatsApp', 'Telegram', 'Unknown'].map((option) => <option key={option}>{option}</option>)}
            </select>
          </div>
          <div className="md:col-span-2 flex flex-wrap gap-3 pt-2">
            <Button type="submit" disabled={loading}>{loading ? 'Scanning...' : 'Analyze Opportunity'}</Button>
            <Button type="button" variant="secondary" onClick={() => setForm({
              ...initialForm,
              job_title: 'Java Developer Fresher',
              company_name: 'Infosys',
              job_description: 'Congratulations candidate. No interview required. Pay registration fee today via WhatsApp and receive direct joining letter.',
              salary_offered: '25 LPA',
              company_website_url: 'http://infosys-career-job.xyz',
              hr_email_id: 'infosyscareer@gmail.com',
              platform_source: 'WhatsApp',
            })}>
              <WandSparkles className="mr-2 h-4 w-4" /> Load Demo Scam
            </Button>
            {scanId ? <div className="inline-flex items-center rounded-2xl border border-brand-400/20 bg-brand-500/10 px-4 py-3 text-sm text-brand-200"><ShieldCheck className="mr-2 h-4 w-4" /> Scan saved with ID: {scanId}</div> : null}
          </div>
        </form>
      </Card>

      <div className="space-y-6">
        {loading ? <Card><LoadingSpinner label="Running NLP, salary anomaly, and trust analysis..." /></Card> : <ScanResultCard result={result} />}
        <Card>
          <h3 className="text-xl font-semibold text-white">What gets analyzed?</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <div>• Suspicious keywords, urgency language, fee requests, and phishing patterns</div>
            <div>• Salary anomaly using role + experience benchmarks</div>
            <div>• Company website, HTTPS, domain mismatch, and email legitimacy</div>
            <div>• Channel risk for WhatsApp, Telegram, and unknown sources</div>
          </div>
        </Card>
      </div>
    </div>
  )
}
