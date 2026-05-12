export default function StatCard({ label, value, helper, icon: Icon }) {
  return (
    <div className="glass rounded-3xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-slate-400">{label}</span>
        {Icon ? <Icon className="h-5 w-5 text-brand-300" /> : null}
      </div>
      <div className="text-3xl font-bold text-white">{value}</div>
      <div className="mt-2 text-xs text-slate-500">{helper}</div>
    </div>
  )
}
