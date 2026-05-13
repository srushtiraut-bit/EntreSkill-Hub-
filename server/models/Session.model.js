const mongoose = require('mongoose')

const sessionSchema = new mongoose.Schema({
  mentor:    { type: mongoose.Schema.Types.ObjectId, ref: 'Mentor', required: true },
  mentee:    { type: mongoose.Schema.Types.ObjectId, ref: 'User',   required: true },
  topic:     { type: String, required: true },
  message:   { type: String },
  status:    { type: String, enum: ['pending', 'confirmed', 'completed', 'cancelled'], default: 'pending' },
  scheduledAt: { type: Date },
  duration:  { type: Number, default: 60 },
}, { timestamps: true })

module.exports = mongoose.model('Session', sessionSchema)