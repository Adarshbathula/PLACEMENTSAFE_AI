export default function ExplanationList({ title, items }) {
  if (!items?.length) return null
  return (
    <div>
      <h4 className="mb-3 text-sm font-semibold text-white">{title}</h4>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={`${item}-${idx}`} className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-slate-300">
            • {item}
          </div>
        ))}
      </div>
    </div>
  )
}
