export const formatDate = (value) => new Date(value).toLocaleString()

export const predictionTone = (prediction) => {
  if (prediction === 'Scam') return 'text-rose-400'
  if (prediction === 'Suspicious') return 'text-amber-400'
  return 'text-emerald-400'
}

export const badgeTone = (prediction) => {
  if (prediction === 'Scam') return 'bg-rose-500/10 text-rose-300 border-rose-500/20'
  if (prediction === 'Suspicious') return 'bg-amber-500/10 text-amber-300 border-amber-500/20'
  return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
}
