import { SERVICES, ADDONS } from '../../lib/pricing.js'

export default function Step4Summary({ form, total }) {
  const chosenServices = SERVICES.filter((s) => form.services.includes(s.id))
  const chosenAddons = ADDONS.filter((a) => form.addons.includes(a.id))

  return (
    <div>
      <h2 className="text-xl font-bold mb-1">Review your request</h2>
      <p className="text-sm text-slate-500 mb-6">Double-check the details below, then submit — we'll follow up by email.</p>

      <div className="space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">Services</p>
          <ul className="flex flex-wrap gap-2">
            {chosenServices.map((s) => (
              <li key={s.id} className="px-3 py-1.5 rounded-full bg-indigo/10 text-indigo text-sm font-medium">
                {s.label}
              </li>
            ))}
            {chosenServices.length === 0 && <li className="text-sm text-slate-400">None selected</li>}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">Add-ons</p>
          <ul className="flex flex-wrap gap-2">
            {chosenAddons.map((a) => (
              <li key={a.id} className="px-3 py-1.5 rounded-full bg-emerald/10 text-emerald text-sm font-medium">
                {a.label}
              </li>
            ))}
            {chosenAddons.length === 0 && <li className="text-sm text-slate-400">None selected</li>}
          </ul>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <p><span className="text-slate-400">Pages:</span> <span className="font-medium">{form.pageCount}</span></p>
          <p><span className="text-slate-400">Screens:</span> <span className="font-medium">{form.screenCount}</span></p>
          <p><span className="text-slate-400">Launch target:</span> <span className="font-medium">{form.launchDate || '—'}</span></p>
          <p><span className="text-slate-400">Budget:</span> <span className="font-medium">{form.budget || '—'}</span></p>
        </div>

        {form.notes && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">Notes</p>
            <p className="text-sm text-slate-600 whitespace-pre-wrap">{form.notes}</p>
          </div>
        )}

        <hr className="border-border" />

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">Full name</label>
            <input
              id="name"
              value={form.clientName}
              onChange={(e) => form.setClientName(e.target.value)}
              required
              className="w-full rounded-xl border border-border px-4 py-2.5 text-sm focus:border-indigo focus:ring-2 focus:ring-indigo/20 outline-none"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
            <input
              id="email"
              type="email"
              value={form.clientEmail}
              onChange={(e) => form.setClientEmail(e.target.value)}
              required
              className="w-full rounded-xl border border-border px-4 py-2.5 text-sm focus:border-indigo focus:ring-2 focus:ring-indigo/20 outline-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-sm text-slate-500">Estimated total</span>
          <span className="text-2xl font-extrabold text-emerald">${total.toLocaleString()}</span>
        </div>
      </div>
    </div>
  )
}
