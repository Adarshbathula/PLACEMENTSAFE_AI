import { useState } from 'react'
import toast from 'react-hot-toast'
import Tesseract from 'tesseract.js'
import api from '../api/client'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ScanResultCard from '../components/scanner/ScanResultCard'

export default function EmailScannerPage() {
  const [form, setForm] = useState({ sender_email: '', subject: '', email_body: '' })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [ocrLoading, setOcrLoading] = useState(false)

  const extractTextFromImage = async (file) => {
    if (!file) return
    setOcrLoading(true)
    try {
      const { data } = await Tesseract.recognize(file, 'eng')
      setForm((prev) => ({ ...prev, email_body: `${prev.email_body}\n${data.text}`.trim() }))
      toast.success('Screenshot text extracted successfully')
    } catch {
      toast.error('Unable to read screenshot text')
    } finally {
      setOcrLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/scans/email', form)
      setResult(data.result)
      toast.success('Email scanned successfully')
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Unable to scan email')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <Card>
        <div className="mb-6">
          <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Module 3</div>
          <h1 className="mt-2 text-3xl font-bold text-white">Email HR Scam Detector</h1>
          <p className="mt-3 text-sm text-slate-400">Analyze fake sender domains, grammar issues, phishing wording, impersonation attempts, and high-pressure offer language. Supports pasted content and screenshot OCR.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Sender Email</label>
            <input className="input" type="email" value={form.sender_email} onChange={(e) => setForm({ ...form, sender_email: e.target.value })} />
          </div>
          <div>
            <label className="label">Subject</label>
            <input className="input" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
          </div>
          <div>
            <label className="label">Upload Screenshot (OCR)</label>
            <input className="input" type="file" accept="image/*" onChange={(e) => extractTextFromImage(e.target.files?.[0])} />
            {ocrLoading ? <div className="mt-2 text-sm text-brand-300">Extracting text from screenshot...</div> : null}
          </div>
          <div>
            <label className="label">Email Content</label>
            <textarea className="input min-h-56" required value={form.email_body} onChange={(e) => setForm({ ...form, email_body: e.target.value })} />
          </div>
          <div className="flex gap-3">
            <Button type="submit" disabled={loading}>{loading ? 'Analyzing...' : 'Check Email'}</Button>
            <Button type="button" variant="secondary" onClick={() => setForm({ sender_email: 'amazonjobsrecruitment@yahoo.com', subject: 'Immediate Offer Letter', email_body: 'Dear candidate pay training fee immediately to confirm your offer letter. No interview needed.' })}>Load Demo</Button>
          </div>
        </form>
      </Card>
      <div>
        {loading ? <Card><LoadingSpinner label="Validating sender identity and phishing indicators..." /></Card> : <ScanResultCard result={result} />}
      </div>
    </div>
  )
}
