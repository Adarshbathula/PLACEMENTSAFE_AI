import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../api/client'
import Button from '../components/common/Button'
import Card from '../components/common/Card'

export default function ChatAssistantPage() {
  const [history, setHistory] = useState([])
  const [scanId, setScanId] = useState('')
  const [message, setMessage] = useState('Why is this marked as scam?')
  const [chat, setChat] = useState([
    { role: 'assistant', text: 'Ask me about a scan result. I can explain risk score, salary anomaly, domain mismatch, or safe next steps.' },
  ])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const loadHistory = async () => {
      const { data } = await api.get('/scans/history?limit=20')
      setHistory(data)
      if (data[0]) setScanId(data[0].id)
    }
    loadHistory()
  }, [])

  const ask = async (e) => {
    e.preventDefault()
    setLoading(true)
    const userMessage = message
    setChat((prev) => [...prev, { role: 'user', text: userMessage }])
    setMessage('')
    try {
      const { data } = await api.post('/scans/assistant/chat', { scan_id: scanId, message: userMessage })
      setChat((prev) => [...prev, { role: 'assistant', text: data.reply }])
    } catch {
      toast.error('Assistant is unavailable right now')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.78fr_1.22fr]">
      <Card>
        <div className="mb-6">
          <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Bonus Feature</div>
          <h1 className="mt-2 text-3xl font-bold text-white">AI Chatbot Assistant</h1>
          <p className="mt-3 text-sm text-slate-400">A context-aware assistant that explains why a scan is risky and what students should do next.</p>
        </div>
        <div>
          <label className="label">Select scan context</label>
          <select className="input" value={scanId} onChange={(e) => setScanId(e.target.value)}>
            {history.map((item) => (
              <option key={item.id} value={item.id}>
                {item.scan_type} - {item.input_data.company_name || item.input_data.subject || item.input_data.title || item.input_data.url || 'Scan'}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-4 rounded-3xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-300">
          Suggested questions:
          <div className="mt-2 space-y-2 text-slate-400">
            <div>• Why is this marked as scam?</div>
            <div>• Is the salary suspicious?</div>
            <div>• What domain issue was found?</div>
            <div>• What should I do next?</div>
          </div>
        </div>
      </Card>
      <Card className="flex min-h-[70vh] flex-col">
        <div className="mb-4 text-sm text-slate-400">Conversation</div>
        <div className="flex-1 space-y-4 overflow-y-auto rounded-3xl border border-white/10 bg-slate-950/60 p-4">
          {chat.map((item, idx) => (
            <div key={`${item.role}-${idx}`} className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-7 ${item.role === 'user' ? 'ml-auto bg-brand-500 text-white' : 'bg-slate-900 text-slate-200'}`}>
              {item.text}
            </div>
          ))}
        </div>
        <form onSubmit={ask} className="mt-4 flex gap-3">
          <input className="input" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ask about the selected scan..." />
          <Button type="submit" disabled={loading}>{loading ? 'Thinking...' : 'Ask'}</Button>
        </form>
      </Card>
    </div>
  )
}
