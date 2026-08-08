import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

// Single-admin auth for a small agency dashboard: the admin's email/password
// hash live in env vars rather than a users collection. For multiple admin
// accounts, swap this for an Admin model + bcrypt-compare against the DB.
export async function login(req, res, next) {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' })
    }

    const adminEmail = process.env.ADMIN_EMAIL
    const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH

    if (!adminEmail || !adminPasswordHash) {
      return res.status(500).json({ message: 'Admin account is not configured.' })
    }

    if (email.toLowerCase() !== adminEmail.toLowerCase()) {
      return res.status(401).json({ message: 'Invalid credentials.' })
    }

    const match = await bcrypt.compare(password, adminPasswordHash)
    if (!match) return res.status(401).json({ message: 'Invalid credentials.' })

    const token = jwt.sign({ role: 'admin', email: adminEmail }, process.env.JWT_SECRET, { expiresIn: '12h' })
    res.json({ token })
  } catch (err) {
    next(err)
  }
}
