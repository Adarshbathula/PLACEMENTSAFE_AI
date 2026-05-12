export default function RiskMeter({ score = 0 }) {
  const color = score >= 70 ? 'from-rose-500 to-red-400' : score >= 35 ? 'from-amber-500 to-yellow-400' : 'from-emerald-500 to-teal-400'
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm text-slate-300">
        <span>Risk Meter</span>
        <span>{score}%</span>
      </div>
      <div className="h-4 overflow-hidden rounded-full bg-slate-800">
        <div className={`h-full rounded-full bg-gradient-to-r ${color}`} style={{ width: `${Math.min(score, 100)}%` }} />
      </div>
      <div className="flex justify-between text-xs text-slate-500">
        <span>Safe</span>
        <span>Suspicious</span>
        <span>Dangerous</span>
      </div>
    </div>
  )
}
