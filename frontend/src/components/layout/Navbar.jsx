import { Bell, ShieldCheck } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function Navbar() {
  const { user } = useAuth()
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-slate-950/80 px-4 py-4 backdrop-blur xl:px-8">
      <div>
        <div className="text-sm uppercase tracking-[0.3em] text-brand-300">PlacementSafe AI</div>
        <div className="text-xs text-slate-400">Real-time AI protection for student opportunities</div>
      </div>
      <div className="flex items-center gap-3">
        <button className="glass rounded-2xl p-3">
          <Bell className="h-5 w-5 text-slate-200" />
        </button>
        <div className="glass flex items-center gap-3 rounded-2xl px-4 py-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-500/20 text-brand-200">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold text-white">{user?.name || 'Student User'}</div>
            <div className="text-xs text-slate-400">{user?.email}</div>
          </div>
        </div>
      </div>
    </header>
  )
}
