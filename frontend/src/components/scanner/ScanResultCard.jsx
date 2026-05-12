import Card from '../common/Card'
import RiskMeter from '../common/RiskMeter'
import ExplanationList from './ExplanationList'
import HighlightedText from './HighlightedText'
import { badgeTone, predictionTone } from '../../utils/formatters'

export default function ScanResultCard({ result }) {
  if (!result) return null
  return (
    <Card className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="mb-3 text-sm uppercase tracking-[0.3em] text-brand-300">AI Result</div>
          <div className={`mb-2 text-3xl font-bold ${predictionTone(result.prediction)}`}>{result.prediction}</div>
          <div className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${badgeTone(result.prediction)}`}>
            Scam Probability {result.scam_probability}% · Trust Score {result.trust_score}/100 · Confidence {result.confidence_score}%
          </div>
        </div>
        <div className="w-full max-w-sm">
          <RiskMeter score={result.scam_probability} />
        </div>
      </div>
      <ExplanationList title="Why did the AI say this?" items={result.reasons} />
      <HighlightedText phrases={result.suspicious_phrases} />
      <ExplanationList title="Top model signals" items={result.top_model_terms} />
      <ExplanationList title="Recommended next steps" items={result.recommendations} />
    </Card>
  )
}
