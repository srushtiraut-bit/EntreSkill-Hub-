const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  user:            { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  roadmap:         { type: mongoose.Schema.Types.ObjectId, ref: 'Roadmap', required: true },
  completedSteps:  [{ type: Number }],
  percentComplete: { type: Number, default: 0 },
  startedAt:       { type: Date, default: Date.now },
  lastUpdated:     { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Progress', progressSchema);