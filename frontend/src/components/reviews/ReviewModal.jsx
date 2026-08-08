import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, X } from 'lucide-react'
import { submitReview } from '../../lib/api.js'

export default function ReviewModal({ open, onClose, onSubmitted }) {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [clientName, setClientName] = useState('')
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const reset = () => {
    setRating(0)
    setClientName('')
    setComment('')
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!rating || !clientName.trim() || !comment.trim()) {
      setError('Please add a rating, your name, and a comment.')
      return
    }
    setSubmitting(true)
    setError('')
    try {
      await submitReview({ clientName, comment, rating })
      onSubmitted?.()
      reset()
      onClose()
    } catch {
      setError('Could not submit your review. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            className="bg-white rounded-2xl p-6 w-full max-w-md relative shadow-xl"
          >
            <button type="button" onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700">
              <X size={20} />
            </button>

            <h3 className="text-lg font-bold mb-1">Leave a review</h3>
            <p className="text-sm text-slate-500 mb-5">Tell other clients about your experience.</p>

            <div className="flex gap-1 mb-5">
              {Array.from({ length: 5 }).map((_, i) => {
                const value = i + 1
                return (
                  <button
                    type="button"
                    key={value}
                    onMouseEnter={() => setHoverRating(value)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(value)}
                    aria-label={`${value} star`}
                  >
                    <Star
                      size={28}
                      className={(hoverRating || rating) >= value ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}
                    />
                  </button>
                )
              })}
            </div>

            <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="rev-name">Name / company</label>
            <input
              id="rev-name"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full rounded-xl border border-border px-4 py-2.5 text-sm mb-4 focus:border-indigo focus:ring-2 focus:ring-indigo/20 outline-none"
            />

            <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="rev-comment">Comment</label>
            <textarea
              id="rev-comment"
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full rounded-xl border border-border px-4 py-2.5 text-sm mb-4 resize-none focus:border-indigo focus:ring-2 focus:ring-indigo/20 outline-none"
            />

            {error && <p className="text-sm text-red-500 mb-3">{error}</p>}

            <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-50">
              {submitting ? 'Submitting…' : 'Submit review'}
            </button>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
