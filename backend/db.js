import mongoose from 'mongoose'
import { loadEnvFile } from 'node:process'

export default async function connectDB() {
  // Use the hosting variable, or load the local credentials file.
  if (!process.env.MONGODB_URI) {
    loadEnvFile(new URL('./atlas-credentials.env', import.meta.url))
  }
  await mongoose.connect(process.env.MONGODB_URI, { dbName: 'count' })
  console.log('Connected to MongoDB')
}
