// Mirrors frontend/src/lib/pricing.js — server recalculates the total
// independently so a tampered client-side price is never trusted.

export const SERVICES = {
  'custom-website': 800,
  ecommerce: 1800,
  'ui-ux': 600,
  'design-system': 500,
  'mobile-app': 2500
}

export const ADDONS = {
  auth: 250,
  payments: 350,
  seo: 150,
  cms: 300
}

export const PRICE_PER_PAGE = 40
export const PRICE_PER_SCREEN = 60

export function calculateTotal({ services = [], addons = [], pageCount = 0, screenCount = 0 }) {
  const serviceTotal = services.reduce((sum, id) => sum + (SERVICES[id] || 0), 0)
  const addonTotal = addons.reduce((sum, id) => sum + (ADDONS[id] || 0), 0)
  return serviceTotal + addonTotal + pageCount * PRICE_PER_PAGE + screenCount * PRICE_PER_SCREEN
}
