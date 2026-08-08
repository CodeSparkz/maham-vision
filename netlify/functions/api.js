// Wraps the Express app (backend/app.js) so it can run as a single
// Netlify serverless function, reusing one MongoDB connection across
// warm invocations instead of reconnecting on every request.
import serverless from 'serverless-http'
import mongoose from 'mongoose'
import app from '../../backend/app.js'

let isConnected = false

async function ensureDB() {
  if (isConnected) return
  await mongoose.connect(process.env.MONGO_URI)
  isConnected = true
}

const expressHandler = serverless(app)

export const handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false
  await ensureDB()

  // Netlify invokes this function at /.netlify/functions/api/api/<route>
  // (see the redirect in netlify.toml) — strip the function-path prefix
  // so Express sees the same /api/<route> paths it expects locally.
  event.path = event.path.replace('/.netlify/functions/api', '') || '/'

  return expressHandler(event, context)
}
