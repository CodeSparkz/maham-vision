import Quote from '../models/Quote.js'
import { calculateTotal, SERVICES, ADDONS } from '../config/pricing.js'

export async function createQuote(req, res, next) {
  try {
    const { clientName, clientEmail, services = [], addons = [], pageCount, screenCount, launchDate, budget, notes } = req.body

    if (!clientName?.trim() || !clientEmail?.trim()) {
      return res.status(400).json({ message: 'Name and email are required.' })
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail)
    if (!emailOk) return res.status(400).json({ message: 'Please provide a valid email.' })

    const validServices = services.filter((s) => Object.hasOwn(SERVICES, s))
    const validAddons = addons.filter((a) => Object.hasOwn(ADDONS, a))
    if (validServices.length === 0) {
      return res.status(400).json({ message: 'Select at least one service.' })
    }

    // Total is always recalculated server-side — never trust the client's number.
    const total = calculateTotal({
      services: validServices,
      addons: validAddons,
      pageCount: Math.max(0, Number(pageCount) || 0),
      screenCount: Math.max(0, Number(screenCount) || 0)
    })

    const quote = await Quote.create({
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim().toLowerCase(),
      services: validServices,
      addons: validAddons,
      pageCount: Math.max(0, Number(pageCount) || 0),
      screenCount: Math.max(0, Number(screenCount) || 0),
      launchDate,
      budget,
      notes,
      total
    })

    res.status(201).json(quote)
  } catch (err) {
    next(err)
  }
}

export async function listQuotes(req, res, next) {
  try {
    const quotes = await Quote.find().sort({ createdAt: -1 })
    res.json(quotes)
  } catch (err) {
    next(err)
  }
}

export async function updateQuoteStatus(req, res, next) {
  try {
    const { status } = req.body
    const allowed = ['Pending', 'In Progress', 'Completed', 'Archived']
    if (!allowed.includes(status)) return res.status(400).json({ message: 'Invalid status.' })

    const quote = await Quote.findByIdAndUpdate(req.params.id, { status }, { new: true })
    if (!quote) return res.status(404).json({ message: 'Quote not found.' })
    res.json(quote)
  } catch (err) {
    next(err)
  }
}
