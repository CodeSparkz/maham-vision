import Review from '../models/Review.js'

export async function createReview(req, res, next) {
  try {
    const { clientName, comment, rating } = req.body

    if (!clientName?.trim() || !comment?.trim()) {
      return res.status(400).json({ message: 'Name and comment are required.' })
    }
    const numericRating = Number(rating)
    if (!Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5) {
      return res.status(400).json({ message: 'Rating must be an integer from 1 to 5.' })
    }

    // New reviews are unpublished until an admin approves them.
    const review = await Review.create({
      clientName: clientName.trim().slice(0, 100),
      comment: comment.trim().slice(0, 1000),
      rating: numericRating,
      approved: false
    })

    res.status(201).json(review)
  } catch (err) {
    next(err)
  }
}

// Public: only approved reviews, newest first.
export async function listPublicReviews(req, res, next) {
  try {
    const reviews = await Review.find({ approved: true }).sort({ createdAt: -1 })
    res.json(reviews)
  } catch (err) {
    next(err)
  }
}

// Admin: every review, for moderation.
export async function listAllReviews(req, res, next) {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 })
    res.json(reviews)
  } catch (err) {
    next(err)
  }
}

export async function moderateReview(req, res, next) {
  try {
    const { approved } = req.body
    const review = await Review.findByIdAndUpdate(req.params.id, { approved: Boolean(approved) }, { new: true })
    if (!review) return res.status(404).json({ message: 'Review not found.' })
    res.json(review)
  } catch (err) {
    next(err)
  }
}

export async function deleteReview(req, res, next) {
  try {
    const review = await Review.findByIdAndDelete(req.params.id)
    if (!review) return res.status(404).json({ message: 'Review not found.' })
    res.json({ message: 'Review deleted.' })
  } catch (err) {
    next(err)
  }
}
