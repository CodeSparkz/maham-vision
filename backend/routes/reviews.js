import { Router } from 'express'
import {
  createReview,
  listPublicReviews,
  listAllReviews,
  moderateReview,
  deleteReview
} from '../controllers/reviewController.js'
import { requireAdmin } from '../middleware/auth.js'

const router = Router()

router.get('/', listPublicReviews)                 // public — approved only
router.post('/', createReview)                      // public — submit a review

router.get('/all', requireAdmin, listAllReviews)     // admin — every review
router.patch('/:id', requireAdmin, moderateReview)   // admin — approve/hide
router.delete('/:id', requireAdmin, deleteReview)    // admin — delete

export default router
