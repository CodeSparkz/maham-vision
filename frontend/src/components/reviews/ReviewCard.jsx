import { Star } from 'lucide-react'

export default function ReviewCard({ review }) {
  const initials = review.clientName
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className="card p-6">
      <div className="flex items-center gap-3 mb-3">
        <div className="h-10 w-10 rounded-full bg-m-gradient text-white flex items-center justify-center text-sm font-semibold">
          {initials}
        </div>
        <div>
          <p className="font-semibold text-slate-800 text-sm">{review.clientName}</p>
          <p className="text-xs text-slate-400">
            {new Date(review.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
      </div>

      <div className="flex gap-0.5 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}
          />
        ))}
      </div>

      <p className="text-sm text-slate-600 leading-relaxed">{review.comment}</p>
    </div>
  )
}
