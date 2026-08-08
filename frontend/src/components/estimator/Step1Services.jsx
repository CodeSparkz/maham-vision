import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { SERVICES } from '../../lib/pricing.js'

export default function Step1Services({ selected, onToggle }) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-1">What do you need built?</h2>
      <p className="text-sm text-slate-500 mb-6">Select all services that apply. You can combine multiple.</p>

      <div className="grid sm:grid-cols-2 gap-4">
        {SERVICES.map((svc) => {
          const isSelected = selected.includes(svc.id)
          return (
            <motion.button
              key={svc.id}
              type="button"
              onClick={() => onToggle(svc.id)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className={`text-left p-5 rounded-2xl border-2 transition-colors relative
                ${isSelected ? 'border-indigo bg-indigo/5 shadow-card-hover' : 'border-border bg-white hover:border-indigo/40'}`}
            >
              {isSelected && (
                <span className="absolute top-4 right-4 h-6 w-6 rounded-full bg-indigo text-white flex items-center justify-center">
                  <Check size={14} />
                </span>
              )}
              <p className="font-semibold text-slate-800 pr-8">{svc.label}</p>
              <p className="text-sm text-slate-500 mt-1">{svc.blurb}</p>
              <p className="text-sm font-semibold text-indigo mt-3">from ${svc.base}</p>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
