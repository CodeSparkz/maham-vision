import { Router } from 'express'
import { createQuote, listQuotes, updateQuoteStatus } from '../controllers/quoteController.js'
import { requireAdmin } from '../middleware/auth.js'

const router = Router()

router.post('/', createQuote)          // public — submit a quote request
router.get('/', requireAdmin, listQuotes)              // admin — list all quotes
router.patch('/:id', requireAdmin, updateQuoteStatus)   // admin — change status

export default router
