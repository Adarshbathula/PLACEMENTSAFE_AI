import { Bot, BriefcaseBusiness, Building2, ChartColumn, FileText, Globe, Home, LogOut, Mail, MessageSquareWarning, Settings, ShieldAlert, UserCircle2, Users } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const navItems = [
  { to: '/app/dashboard', label: 'Dashboard', icon: Home },
  { to: '/app/scanner/job', label: 'Job Scanner', icon: BriefcaseBusiness },
  { to: '/app/scanner/message', label: 'WhatsApp Scanner', icon: MessageSquareWarning },
  { to: '/app/scanner/email', label: 'Email Scanner', icon: Mail },
  { to: '/app/scanner/company', label: 'Company Analyzer', icon: Building2 },
  { to: '/app/scanner/scholarship', label: 'Scholarship Checker', icon: ShieldAlert },
  { to: '/app/scanner/url', label: 'URL Scanner', icon: Globe },
  { to: '/app/reports', label: 'Reports & History', icon: FileText },
  { to: '/app/community', label: 'Community Reports', icon: Users },
  { to: '/app/assistant', label: 'AI Chat Assistant', icon: Bot },
  { to: '/app/profile', label: 'Profile', icon: UserCircle2 },
  { to: '/app/settings', label: 'Settings', icon: Settings },
]

export default function Sidebar() {
  const { logout } = useAuth()
  return (
    <aside className="hidden border-r border-white/10 bg-slate-950/70 px-4 py-6 xl:block xl:w-80">
      <div className="mb-8 rounded-3xl border border-brand-400/20 bg-brand-500/10 p-5">
        <div className="text-xs uppercase tracking-[0.35em] text-brand-300">PlacementSafe AI</div>
        <h1 className="mt-3 text-2xl font-bold text-white">Protecting Students from Fake Opportunities</h1>
        <p className="mt-3 text-sm text-slate-300">Explainable AI, risk scoring, dashboards, reports, and community intelligence in one platform.</p>
      </div>
      <nav className="space-y-2">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${
                isActive ? 'bg-brand-500 text-white shadow-glow' : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </nav>
      <button onClick={logout} className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white">
        <LogOut className="h-4 w-4" /> Logout
      </button>
      <div className="mt-8 rounded-3xl border border-white/10 bg-slate-900/60 p-4 text-xs text-slate-400">
        <div className="mb-2 flex items-center gap-2 text-slate-200"><ChartColumn className="h-4 w-4 text-brand-300" /> Placement ready feature set</div>
        JWT Auth · MongoDB · FastAPI · Tailwind · Recharts · Explainable AI · PDF Reports · Chrome Extension
      </div>
    </aside>
  )
}
