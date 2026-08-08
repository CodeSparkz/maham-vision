import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import rateLimit from 'express-rate-limit'
import { connectDB } from './config/db.js'
import quoteRoutes from './routes/quotes.js'
import reviewRoutes from './routes/reviews.js'
import authRoutes from './routes/auth.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

dotenv.config()

const app = express()

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }))
app.use(express.json({ limit: '20kb' }))

// Throttle public write endpoints (quote & review submission) to curb spam/abuse.
const writeLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 30 })
app.use('/api/quotes', writeLimiter)
app.use('/api/reviews', writeLimiter)

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))
app.use('/api/quotes', quoteRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/auth', authRoutes)

app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 5000

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Maham's Vision API running on port ${PORT}`))
})
