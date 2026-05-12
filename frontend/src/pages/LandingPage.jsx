import { motion } from 'framer-motion'
import { ArrowRight, Bot, Building2, FileText, Globe, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'

const features = [
  { icon: ShieldCheck, title: 'AI Scam Detection', desc: 'Detect fake jobs, internship fraud, phishing drives, scholarship scams, and HR impersonation.' },
  { icon: Bot, title: 'Explainable AI', desc: 'Get scam probability, trust score, suspicious keywords, salary anomaly checks, and domain mismatch reasons.' },
  { icon: TrendingUp, title: 'Analytics Dashboard', desc: 'Track scan volume, risk patterns, monthly activity, saved reports, and recent investigations.' },
  { icon: FileText, title: 'PDF Reports', desc: 'Generate placement-ready reports for submissions, internal audits, and hackathon demos.' },
  { icon: Building2, title: 'Company Trust Analyzer', desc: 'Inspect domains, HTTPS, social presence, WHOIS age signals, and domain legitimacy.' },
  { icon: Globe, title: 'Bonus Ecosystem', desc: 'Voice scanner, URL scanner, Chrome extension, AI assistant, community scam reporting, and multi-language support.' },
]

const faqs = [
  ['Is this using real ML?', 'Yes. The project includes TF-IDF, Logistic Regression, Random Forest, Naive Bayes, optional XGBoost, model comparison, and an optional BERT training module.'],
  ['Can I deploy this project?', 'Yes. The frontend is Vercel-ready, backend is Render/Railway-ready, and MongoDB Atlas can be used for production storage.'],
  ['Does it support final year project documentation?', 'Yes. The repository includes architecture, deployment guide, sample datasets, and testing payloads for academic submission and portfolio use.'],
]

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div>
          <div className="text-xs uppercase tracking-[0.4em] text-brand-300">PlacementSafe AI</div>
          <div className="text-sm text-slate-400">Protecting Students from Fake Jobs, Internship Scams & Placement Fraud</div>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white">Login</Link>
          <Link to="/register" className="rounded-2xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-400">Get Started</Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-16 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-400/20 bg-brand-500/10 px-4 py-2 text-sm text-brand-200">
            <Sparkles className="h-4 w-4" /> Final Year Project + Portfolio Ready
          </div>
          <h1 className="max-w-3xl text-5xl font-black leading-tight text-white md:text-6xl">
            AI-powered scam defense for <span className="bg-gradient-to-r from-brand-300 to-cyan-300 bg-clip-text text-transparent">students, freshers, and campus placements</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Detect fake jobs, fake internships, phishing placement drives, WhatsApp scams, fake HR emails, and suspicious salary offers using explainable AI and live trust signals.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/register" className="inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-6 py-4 font-semibold text-white transition hover:bg-brand-400">
              Launch Dashboard <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#demo" className="rounded-2xl border border-white/10 px-6 py-4 font-semibold text-slate-200 transition hover:bg-white/5">See Demo</a>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ['95%', 'Fraud signal visibility'],
              ['10+', 'Scam modules'],
              ['PDF', 'Downloadable reports'],
            ].map(([value, label]) => (
              <div key={label} className="glass rounded-3xl p-5">
                <div className="text-3xl font-bold text-white">{value}</div>
                <div className="mt-2 text-sm text-slate-400">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="glass rounded-[2rem] p-6 shadow-glow">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-400">Live Demo Preview</div>
              <div className="text-xl font-bold text-white">Scam risk assessment</div>
            </div>
            <div className="rounded-full bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-300">Dangerous</div>
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-5">
              <div className="text-sm text-slate-400">Sample message</div>
              <p className="mt-3 text-sm leading-7 text-slate-200">“Congratulations! Pay ₹1500 registration fee for Infosys interview. Limited seats. Reply urgently on Telegram.”</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-slate-900/60 p-4">
                <div className="text-xs text-slate-500">Scam Probability</div>
                <div className="mt-2 text-2xl font-bold text-rose-400">87%</div>
              </div>
              <div className="rounded-3xl bg-slate-900/60 p-4">
                <div className="text-xs text-slate-500">Trust Score</div>
                <div className="mt-2 text-2xl font-bold text-amber-300">13/100</div>
              </div>
              <div className="rounded-3xl bg-slate-900/60 p-4">
                <div className="text-xs text-slate-500">Confidence</div>
                <div className="mt-2 text-2xl font-bold text-brand-300">91%</div>
              </div>
            </div>
            <div className="space-y-2 rounded-3xl border border-white/10 bg-slate-900/60 p-5 text-sm text-slate-300">
              <div>• Registration fee request detected</div>
              <div>• Urgency and pressure wording found</div>
              <div>• Unofficial channel: Telegram/WhatsApp</div>
              <div>• Company impersonation pattern identified</div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 text-center">
          <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Feature Stack</div>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">Built for final year projects, hackathons, and placements</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass rounded-3xl p-6">
              <div className="mb-4 inline-flex rounded-2xl bg-brand-500/10 p-3 text-brand-200"><Icon className="h-6 w-6" /></div>
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="demo" className="mx-auto max-w-7xl px-6 py-10">
        <div className="glass grid gap-8 rounded-[2rem] p-8 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Architecture Snapshot</div>
            <h3 className="mt-3 text-3xl font-bold text-white">React frontend + FastAPI backend + ML microservice + MongoDB Atlas</h3>
            <p className="mt-4 text-slate-300">Frontend forms send scan payloads to the API. The backend authenticates, validates, saves history, requests ML analysis, stores results, generates PDF reports, and powers analytics. The ML service performs TF-IDF vectorization, ensemble scoring, keyword extraction, salary anomaly checks, and explainable reasoning.</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 font-mono text-sm text-slate-300">
            <div>Student → Scanner UI → FastAPI API</div>
            <div className="my-3 text-brand-300">↳ JWT Auth + Mongo History + Report Engine</div>
            <div>↳ ML Service → NLP Classifier + Rules + Company Trust Checks</div>
            <div className="mt-3">Result → Risk Meter + Reasons + Dashboard + PDF</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            ['Student Testimonial', '“The explainable AI module made our project presentation stand out during viva.”'],
            ['Hackathon Value', '“The scam report, extension idea, and dashboard made it look like a startup-grade demo.”'],
            ['Placement Value', '“This project clearly shows full-stack, AI/ML, security, and deployment skills in one repo.”'],
          ].map(([title, text]) => (
            <div key={title} className="glass rounded-3xl p-6">
              <div className="text-lg font-semibold text-white">{title}</div>
              <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </section>


      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="glass rounded-3xl p-6 lg:col-span-2">
            <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Contact</div>
            <h3 className="mt-3 text-3xl font-bold text-white">Need a demo for your project review or hackathon?</h3>
            <p className="mt-4 text-sm leading-7 text-slate-400">Use this repository as a strong base for final year presentations, documentation, and deployment-ready demos. Customize branding, add your institution name, and integrate richer datasets for even better performance.</p>
          </div>
          <div className="glass rounded-3xl p-6">
            <div className="text-sm text-slate-400">Project Contact</div>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div>Email: demo@placementsafe.ai</div>
              <div>Use case: Final year project / hackathon / portfolio</div>
              <div>Stack: React · FastAPI · MongoDB · AI/ML</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8 text-center">
          <div className="text-xs uppercase tracking-[0.35em] text-brand-300">FAQ</div>
          <h2 className="mt-3 text-3xl font-bold text-white">Frequently asked questions</h2>
        </div>
        <div className="space-y-4">
          {faqs.map(([question, answer]) => (
            <div key={question} className="glass rounded-3xl p-6">
              <h3 className="text-lg font-semibold text-white">{question}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="glass flex flex-col items-start justify-between gap-8 rounded-[2rem] p-8 md:flex-row md:items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.35em] text-brand-300">Ready to build?</div>
            <h3 className="mt-3 text-3xl font-bold text-white">Deploy PlacementSafe AI and showcase a real-world social impact project.</h3>
          </div>
          <Link to="/register" className="inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-6 py-4 font-semibold text-white transition hover:bg-brand-400">
            Start Now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
