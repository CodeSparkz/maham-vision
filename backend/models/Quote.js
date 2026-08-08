import mongoose from 'mongoose'

const quoteSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: true, trim: true },
    clientEmail: { type: String, required: true, trim: true, lowercase: true },
    services: { type: [String], default: [] },
    addons: { type: [String], default: [] },
    pageCount: { type: Number, default: 0, min: 0 },
    screenCount: { type: Number, default: 0, min: 0 },
    launchDate: { type: String },
    budget: { type: String },
    notes: { type: String, trim: true, maxlength: 2000 },
    total: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Completed', 'Archived'],
      default: 'Pending'
    }
  },
  { timestamps: true }
)

export default mongoose.model('Quote', quoteSchema)
