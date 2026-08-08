import { ADDONS } from '../../lib/pricing.js'

export default function Step2Scope({ addons, onToggleAddon, pageCount, setPageCount, screenCount, setScreenCount }) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-1">Scope & add-ons</h2>
      <p className="text-sm text-slate-500 mb-6">Fine-tune the feature set and rough size of the project.</p>

      <div className="grid sm:grid-cols-2 gap-3 mb-8">
        {ADDONS.map((addon) => (
          <label
            key={addon.id}
            className={`flex items-center justify-between gap-3 p-4 rounded-xl border cursor-pointer transition-colors
              ${addons.includes(addon.id) ? 'border-indigo bg-indigo/5' : 'border-border bg-white hover:border-indigo/40'}`}
          >
            <span className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={addons.includes(addon.id)}
                onChange={() => onToggleAddon(addon.id)}
                className="h-4 w-4 accent-[#4F46E5]"
              />
              <span className="text-sm font-medium text-slate-700">{addon.label}</span>
            </span>
            <span className="text-sm text-slate-400">+${addon.price}</span>
          </label>
        ))}
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex justify-between mb-2">
            <label htmlFor="pages" className="text-sm font-medium text-slate-700">Page count</label>
            <span className="text-sm font-semibold text-indigo">{pageCount} pages</span>
          </div>
          <input
            id="pages"
            type="range"
            min="1"
            max="30"
            value={pageCount}
            onChange={(e) => setPageCount(Number(e.target.value))}
            className="w-full accent-[#4F46E5]"
          />
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label htmlFor="screens" className="text-sm font-medium text-slate-700">Number of app screens</label>
            <span className="text-sm font-semibold text-indigo">{screenCount} screens</span>
          </div>
          <input
            id="screens"
            type="range"
            min="0"
            max="40"
            value={screenCount}
            onChange={(e) => setScreenCount(Number(e.target.value))}
            className="w-full accent-[#4F46E5]"
          />
        </div>
      </div>
    </div>
  )
}
