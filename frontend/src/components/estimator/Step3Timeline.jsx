const BUDGETS = ['Under $1,000', '$1,000 – $3,000', '$3,000 – $8,000', '$8,000+']

export default function Step3Timeline({ launchDate, setLaunchDate, budget, setBudget, notes, setNotes }) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-1">Timeline & budget</h2>
      <p className="text-sm text-slate-500 mb-6">Help us plan around your target launch window.</p>

      <div className="space-y-6">
        <div>
          <label htmlFor="launch" className="block text-sm font-medium text-slate-700 mb-2">Target launch date</label>
          <input
            id="launch"
            type="date"
            value={launchDate}
            onChange={(e) => setLaunchDate(e.target.value)}
            className="w-full sm:w-64 rounded-xl border border-border px-4 py-2.5 text-sm focus:border-indigo focus:ring-2 focus:ring-indigo/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Budget range</label>
          <div className="grid sm:grid-cols-2 gap-3">
            {BUDGETS.map((b) => (
              <button
                type="button"
                key={b}
                onClick={() => setBudget(b)}
                className={`p-3 rounded-xl border text-sm font-medium text-left transition-colors
                  ${budget === b ? 'border-indigo bg-indigo/5 text-indigo' : 'border-border text-slate-600 hover:border-indigo/40'}`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-slate-700 mb-2">Project requirements</label>
          <textarea
            id="notes"
            rows={5}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Tell us about your goals, existing brand assets, integrations you need, or anything else..."
            className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:border-indigo focus:ring-2 focus:ring-indigo/20 outline-none resize-none"
          />
        </div>
      </div>
    </div>
  )
}
