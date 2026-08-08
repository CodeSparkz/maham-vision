// Usage: node scripts/hashPassword.js "your-strong-password"
// Copy the printed hash into ADMIN_PASSWORD_HASH in your .env file.
import bcrypt from 'bcryptjs'

const password = process.argv[2]
if (!password) {
  console.error('Usage: node scripts/hashPassword.js "your-password"')
  process.exit(1)
}

const hash = bcrypt.hashSync(password, 10)
console.log(hash)
