export default function HighlightedText({ phrases = [] }) {
  if (!phrases.length) return null
  return (
    <div>
      <h4 className="mb-3 text-sm font-semibold text-white">Highlighted Suspicious Phrases</h4>
      <div className="flex flex-wrap gap-2">
        {phrases.map((phrase, idx) => (
          <span key={`${phrase}-${idx}`} className="rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs text-amber-300">
            {phrase}
          </span>
        ))}
      </div>
    </div>
  )
}
