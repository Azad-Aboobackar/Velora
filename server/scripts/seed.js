import 'dotenv/config'
import { connectDB } from '../config/db.js'
import User from '../models/User.js'
import Product from '../models/Product.js'

if (!process.env.ADMIN_PASSWORD) {
  throw new Error('ADMIN_PASSWORD is required to run the seed script')
}

await connectDB()
await Promise.all([
  Product.deleteMany({}),
  User.deleteOne({ email: process.env.ADMIN_EMAIL || 'admin@velora.test' })
])

await User.create({
  name: 'VELORA Admin',
  email: process.env.ADMIN_EMAIL || 'admin@velora.test',
  password: process.env.ADMIN_PASSWORD,
  role: 'admin'
})

console.log('VELORA seed complete: catalogue cleared and development administrator created')
process.exit(0)
