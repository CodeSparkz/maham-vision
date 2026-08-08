import { useState, useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import StepProgressBar from '../components/estimator/StepProgressBar.jsx'
import Step1Services from '../components/estimator/Step1Services.jsx'
import Step2Scope from '../components/estimator/Step2Scope.jsx'
import Step3Timeline from '../components/estimator/Step3Timeline.jsx'
import Step4Summary from '../components/estimator/Step4Summary.jsx'
import PriceSummary from '../components/estimator/PriceSummary.jsx'
import { calculateTotal } from '../lib/pricing.js'
import { submitQuote } from '../lib/api.js'

const variants = {
  enter: { x: 60, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exit: { x: -60, opacity: 0 }
}

export default function Estimator() {
  const [step, setStep] = useState(1)
  const [services, setServices] = useState([])
  const [addons, setAddons] = useState([])
  const [pageCount, setPageCount] = useState(5)
  const [screenCount, setScreenCount] = useState(0)
  const [launchDate, setLaunchDate] = useState('')
  const [budget, setBudget] = useState('')
  const [notes, setNotes] = useState('')
  const [clientName, setClientName] = useState('')
  const [clientEmail, setClientEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const total = useMemo(
    () => calculateTotal({ services, addons, pageCount, screenCount }),
    [services, addons, pageCount, screenCount]
  )

  const itemCount = services.length + addons.length

  const toggleService = (id) =>
    setServices((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))

  const toggleAddon = (id) =>
    setAddons((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]))

  const canProceed = () => {
    if (step === 1) return services.length > 0
    if (step === 4) return clientName.trim() && clientEmail.trim()
    return true
  }

  const next = () => setStep((s) => Math.min(4, s + 1))
  const back = () => setStep((s) => Math.max(1, s - 1))

  const handleSubmit = async () => {
    setError('')
    setSubmitting(true)
    try {
      await submitQuote({
        clientName,
        clientEmail,
        services,
        addons,
        pageCount,
        screenCount,
        launchDate,
        budget,
        notes,
        total
      })
      setSubmitted(true)
    } catch (err) {
      setError('Something went wrong submitting your request. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-5 py-24 text-center">
        <CheckCircle2 className="mx-auto text-emerald mb-4" size={56} />
        <h1 className="text-2xl font-bold mb-2">Request received</h1>
        <p className="text-slate-500">
          Thanks, {clientName.split(' ')[0] || 'there'}. Maham's Vision will follow up at {clientEmail} within 1–2 business days.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-5 py-12">
      <h1 className="text-3xl font-extrabold mb-2">Project Estimator</h1>
      <p className="text-slate-500 mb-8">Answer a few questions to get an instant ballpark price.</p>

      <StepProgressBar current={step} />

      <div className="grid md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-2 card p-6 md:p-8 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {step === 1 && <Step1Services selected={services} onToggle={toggleService} />}
              {step === 2 && (
                <Step2Scope
                  addons={addons}
                  onToggleAddon={toggleAddon}
                  pageCount={pageCount}
                  setPageCount={setPageCount}
                  screenCount={screenCount}
                  setScreenCount={setScreenCount}
                />
              )}
              {step === 3 && (
                <Step3Timeline
                  launchDate={launchDate}
                  setLaunchDate={setLaunchDate}
                  budget={budget}
                  setBudget={setBudget}
                  notes={notes}
                  setNotes={setNotes}
                />
              )}
              {step === 4 && (
                <Step4Summary
                  form={{
                    services, addons, pageCount, screenCount, launchDate, budget, notes,
                    clientName, setClientName, clientEmail, setClientEmail
                  }}
                  total={total}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {error && <p className="text-sm text-red-500 mt-4">{error}</p>}

          <div className="flex justify-between mt-8 pt-6 border-t border-border">
            <button
              onClick={back}
              disabled={step === 1}
              className="btn-ghost disabled:opacity-0"
            >
              Back
            </button>
            {step < 4 ? (
              <button onClick={next} disabled={!canProceed()} className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed">
                Continue
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!canProceed() || submitting}
                className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {submitting ? 'Submitting…' : 'Submit request'}
              </button>
            )}
          </div>
        </div>

        <PriceSummary total={total} itemCount={itemCount} />
      </div>
    </div>
  )
}
