import 'dotenv/config'
import mongoose from 'mongoose'
import { connectDB } from '../config/db.js'
import User from '../models/User.js'

async function createAdmin() {
  try {
    const requiredVariables = ['MONGODB_URI', 'ADMIN_EMAIL', 'ADMIN_PASSWORD']
    const missingVariables = requiredVariables.filter(
      (variableName) => !process.env[variableName]
    )

    if (missingVariables.length > 0) {
      console.error(
        `Missing required environment variables: ${missingVariables.join(', ')}`
      )
      process.exitCode = 1
      return
    }

    if (process.env.ADMIN_PASSWORD.length < 12) {
      console.error('ADMIN_PASSWORD must be at least 12 characters long.')
      process.exitCode = 1
      return
    }

    await connectDB()

    const email = process.env.ADMIN_EMAIL.trim().toLowerCase()
    const existingUser = await User.findOne({ email })

    if (existingUser) {
      console.log('An account already exists for this email. No changes were made.')
      return
    }

    await User.create({
      name: 'VELORA Administrator',
      email,
      password: process.env.ADMIN_PASSWORD,
      role: 'admin'
    })

    console.log('Administrator account created successfully.')
  } catch (error) {
    console.error('Unable to create the administrator account.')
    process.exitCode = 1
  } finally {
    try {
      await mongoose.disconnect()
    } catch {
      process.exitCode = 1
    }
  }
}

createAdmin()
