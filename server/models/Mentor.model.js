const mongoose = require('mongoose');

const mentorSchema = new mongoose.Schema({
  user:          { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  expertise:     [{ type: String }],
  experience:    { type: Number, default: 0 },
  bio:           { type: String },
  availability:  { type: String, default: 'Weekends' },
  sessionRate:   { type: Number, default: 0 },
  isVerified:    { type: Boolean, default: false },
  rating:        { type: Number, default: 0 },
  totalSessions: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Mentor', mentorSchema);