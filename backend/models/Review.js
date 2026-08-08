import mongoose from 'mongoose'

const reviewSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: true, trim: true, maxlength: 100 },
    comment: { type: String, required: true, trim: true, maxlength: 1000 },
    rating: { type: Number, required: true, min: 1, max: 5 },
    approved: { type: Boolean, default: false }
  },
  { timestamps: true }
)

export default mongoose.model('Review', reviewSchema)
