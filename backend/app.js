import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import quoteRoutes from './routes/quotes.js'
import reviewRoutes from './routes/reviews.js'
import authRoutes from './routes/auth.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

const app = express()

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }))
app.use(express.json({ limit: '20kb' }))

const writeLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 30 })
app.use('/api/quotes', writeLimiter)
app.use('/api/reviews', writeLimiter)

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))
app.use('/api/quotes', quoteRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/auth', authRoutes)

app.use(notFound)
app.use(errorHandler)

export default app