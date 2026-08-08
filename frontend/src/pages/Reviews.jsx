import { useEffect, useState } from 'react'
import ReviewCard from '../components/reviews/ReviewCard.jsx'
import ReviewModal from '../components/reviews/ReviewModal.jsx'
import { fetchReviews } from '../lib/api.js'

export default function Reviews() {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const { data } = await fetchReviews()
      setReviews(data)
    } catch {
      setReviews([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <div className="max-w-5xl mx-auto px-5 py-12">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold mb-1">Client Reviews</h1>
          <p className="text-slate-500">What clients say about working with Maham's Vision.</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="btn-primary">
          Leave a review
        </button>
      </div>

      {loading && <p className="text-slate-400">Loading reviews…</p>}

      {!loading && reviews.length === 0 && (
        <div className="card p-10 text-center text-slate-400">No reviews yet — be the first to leave one.</div>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        {reviews.map((r) => (
          <ReviewCard key={r._id} review={r} />
        ))}
      </div>

      <ReviewModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmitted={load} />
    </div>
  )
}
