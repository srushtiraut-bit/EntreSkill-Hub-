const mongoose = require('mongoose');

const businessIdeaSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category:    { type: String, required: true },
  requiredSkills: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Skill' }],
  estimatedCost: {
    min:      { type: Number, default: 0 },
    max:      { type: Number, default: 0 },
    currency: { type: String, default: 'INR' },
  },
  difficulty:      { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
  timeToStart:     { type: String, default: '1-2 months' },
  potentialIncome: { type: String, default: '' },
  tags:            [{ type: String }],
  image:           { type: String, default: '' },
  isApproved:      { type: Boolean, default: false },
  createdBy:       { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('BusinessIdea', businessIdeaSchema);