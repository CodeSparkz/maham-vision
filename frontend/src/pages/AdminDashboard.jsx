import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut, Star, Trash2 } from 'lucide-react'
import { fetchAllQuotes, updateQuoteStatus, fetchAllReviews, moderateReview, deleteReview } from '../lib/api.js'

const STATUSES = ['Pending', 'In Progress', 'Completed', 'Archived']
const STATUS_COLORS = {
  Pending: 'bg-amber-100 text-amber-700',
  'In Progress': 'bg-indigo/10 text-indigo',
  Completed: 'bg-emerald/10 text-emerald',
  Archived: 'bg-slate-100 text-slate-500'
}

export default function AdminDashboard() {
  const [tab, setTab] = useState('quotes')
  const [quotes, setQuotes] = useState([])
  const [reviews, setReviews] = useState([])
  const navigate = useNavigate()

  const loadQuotes = () => fetchAllQuotes().then((r) => setQuotes(r.data)).catch(() => setQuotes([]))
  const loadReviews = () => fetchAllReviews().then((r) => setReviews(r.data)).catch(() => setReviews([]))

  useEffect(() => {
    loadQuotes()
    loadReviews()
  }, [])

  const logout = () => {
    localStorage.removeItem('mv_admin_token')
    navigate('/admin/login')
  }

  const changeStatus = async (id, status) => {
    setQuotes((qs) => qs.map((q) => (q._id === id ? { ...q, status } : q)))
    await updateQuoteStatus(id, status)
  }

  const toggleApproval = async (id, approved) => {
    setReviews((rs) => rs.map((r) => (r._id === id ? { ...r, approved } : r)))
    await moderateReview(id, { approved })
  }

  const removeReview = async (id) => {
    setReviews((rs) => rs.filter((r) => r._id !== id))
    await deleteReview(id)
  }

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button onClick={logout} className="btn-ghost inline-flex items-center gap-2 text-sm">
          <LogOut size={16} /> Log out
        </button>
      </div>

      <div className="flex gap-2 mb-6 border-b border-border">
        {['quotes', 'reviews'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors
              ${tab === t ? 'border-indigo text-indigo' : 'border-transparent text-slate-400'}`}
          >
            {t === 'quotes' ? 'Quote requests' : 'Review moderation'}
          </button>
        ))}
      </div>

      {tab === 'quotes' && (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-400 border-b border-border">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Services</th>
                <th className="px-5 py-3 font-medium">Budget</th>
                <th className="px-5 py-3 font-medium">Total</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map((q) => (
                <tr key={q._id} className="border-b border-border last:border-0">
                  <td className="px-5 py-3">
                    <p className="font-medium text-slate-800">{q.clientName}</p>
                    <p className="text-xs text-slate-400">{q.clientEmail}</p>
                  </td>
                  <td className="px-5 py-3 text-slate-500">{(q.services || []).join(', ')}</td>
                  <td className="px-5 py-3 text-slate-500">{q.budget || '—'}</td>
                  <td className="px-5 py-3 font-semibold text-emerald">${q.total?.toLocaleString()}</td>
                  <td className="px-5 py-3">
                    <select
                      value={q.status}
                      onChange={(e) => changeStatus(q._id, e.target.value)}
                      className={`text-xs font-semibold rounded-full px-3 py-1.5 border-0 outline-none ${STATUS_COLORS[q.status] || ''}`}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {quotes.length === 0 && (
                <tr><td colSpan={5} className="px-5 py-10 text-center text-slate-400">No quote requests yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'reviews' && (
        <div className="grid sm:grid-cols-2 gap-4">
          {reviews.map((r) => (
            <div key={r._id} className="card p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold text-slate-800">{r.clientName}</p>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className={i < r.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'} />
                  ))}
                </div>
              </div>
              <p className="text-sm text-slate-600 mb-4">{r.comment}</p>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={r.approved}
                    onChange={(e) => toggleApproval(r._id, e.target.checked)}
                    className="accent-[#10B981]"
                  />
                  Published
                </label>
                <button onClick={() => removeReview(r._id)} className="text-red-400 hover:text-red-600">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
          {reviews.length === 0 && <p className="text-slate-400 col-span-2 text-center py-10">No reviews submitted yet.</p>}
        </div>
      )}
    </div>
  )
}
