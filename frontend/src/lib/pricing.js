// Central pricing model — keep this in sync with backend/config/pricing.js
// so the live counter and the server-calculated total always agree.

export const SERVICES = [
  { id: 'custom-website', label: 'Custom Website', base: 800, blurb: 'Hand-built marketing or brochure site.' },
  { id: 'ecommerce', label: 'E-commerce Platform', base: 1800, blurb: 'Full storefront with cart & checkout.' },
  { id: 'ui-ux', label: 'UI/UX Design', base: 600, blurb: 'Wireframes, prototypes & design system.' },
  { id: 'design-system', label: "Maham's Vision Design System", base: 500, blurb: 'Reusable component library & tokens.' },
  { id: 'mobile-app', label: 'Mobile App', base: 2500, blurb: 'iOS & Android app, one shared codebase.' }
]

export const ADDONS = [
  { id: 'auth', label: 'Authentication', price: 250 },
  { id: 'payments', label: 'Payment Gateway', price: 350 },
  { id: 'seo', label: 'SEO Tools', price: 150 },
  { id: 'cms', label: 'CMS Integration', price: 300 }
]

export const PRICE_PER_PAGE = 40
export const PRICE_PER_SCREEN = 60

export function calculateTotal({ services, addons, pageCount, screenCount }) {
  const serviceTotal = services.reduce((sum, id) => {
    const svc = SERVICES.find((s) => s.id === id)
    return sum + (svc ? svc.base : 0)
  }, 0)

  const addonTotal = addons.reduce((sum, id) => {
    const addon = ADDONS.find((a) => a.id === id)
    return sum + (addon ? addon.price : 0)
  }, 0)

  const pagesTotal = (pageCount || 0) * PRICE_PER_PAGE
  const screensTotal = (screenCount || 0) * PRICE_PER_SCREEN

  return serviceTotal + addonTotal + pagesTotal + screensTotal
}
