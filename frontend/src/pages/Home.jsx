import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, ShoppingCart, Layers, Smartphone, PenTool } from 'lucide-react'
import { SERVICES } from '../lib/pricing.js'

const icons = {
  'custom-website': Sparkles,
  ecommerce: ShoppingCart,
  'ui-ux': PenTool,
  'design-system': Layers,
  'mobile-app': Smartphone
}

export default function Home() {
  return (
    <div>
      <section className="max-w-5xl mx-auto px-5 pt-20 pb-16 text-center">
        <span className="inline-block px-3 py-1 rounded-full bg-indigo/10 text-indigo text-xs font-semibold mb-5">
          Design & development studio
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-5">
          Websites and products, <span className="bg-m-gradient bg-clip-text text-transparent">built with vision.</span>
        </h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-8">
          Maham's Vision designs and builds custom websites, e-commerce platforms, and mobile apps —
          get an instant estimate in minutes.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link to="/estimator" className="btn-primary inline-flex items-center gap-2">
            Get a Quote <ArrowRight size={16} />
          </Link>
          <Link to="/reviews" className="btn-ghost">See reviews</Link>
        </div>
      </section>

      <section id="services" className="max-w-6xl mx-auto px-5 pb-24">
        <h2 className="text-2xl font-bold text-center mb-2">What we build</h2>
        <p className="text-center text-slate-500 mb-10">Pick a service in the estimator, or combine a few.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((svc) => {
            const Icon = icons[svc.id]
            return (
              <div key={svc.id} className="card p-6 hover:shadow-card-hover hover:-translate-y-0.5 transition-all">
                <div className="h-11 w-11 rounded-xl bg-m-gradient flex items-center justify-center mb-4">
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="font-semibold text-slate-800 mb-1">{svc.label}</h3>
                <p className="text-sm text-slate-500">{svc.blurb}</p>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
