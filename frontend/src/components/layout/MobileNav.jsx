import { Bot, BriefcaseBusiness, Building2, FileText, Globe, Home, Mail, MessageSquareWarning, ShieldAlert } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const items = [
  { to: '/app/dashboard', label: 'Home', icon: Home },
  { to: '/app/scanner/job', label: 'Jobs', icon: BriefcaseBusiness },
  { to: '/app/scanner/message', label: 'Msgs', icon: MessageSquareWarning },
  { to: '/app/scanner/email', label: 'Email', icon: Mail },
  { to: '/app/scanner/company', label: 'Company', icon: Building2 },
  { to: '/app/scanner/scholarship', label: 'Scholar', icon: ShieldAlert },
  { to: '/app/scanner/url', label: 'URL', icon: Globe },
  { to: '/app/reports', label: 'Reports', icon: FileText },
  { to: '/app/assistant', label: 'Assistant', icon: Bot },
]

export default function MobileNav() {
  return (
    <div className="mb-6 grid grid-cols-3 gap-2 xl:hidden">
      {items.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) => `flex flex-col items-center gap-2 rounded-2xl px-3 py-4 text-xs ${isActive ? 'bg-brand-500 text-white' : 'glass text-slate-300'}`}
        >
          <Icon className="h-4 w-4" />
          {label}
        </NavLink>
      ))}
    </div>
  )
}
