import mongoose from 'mongoose'

// MongoDB adds an ID to each score in the scores collection.
const scoreSchema = new mongoose.Schema({
  nickname: { type: String, required: true, trim: true, maxlength: 30 },
  elapsedTime: { type: Number, required: true, min: 0 },
  timeDifference: { type: Number, required: true, min: 0 },
  createdAt: { type: Date, default: Date.now }
}, { versionKey: false })

export default mongoose.model('Score', scoreSchema)
