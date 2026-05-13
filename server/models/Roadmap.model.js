const mongoose = require('mongoose');

const roadmapStepSchema = new mongoose.Schema({
  stepNumber:    { type: Number, required: true },
  title:         { type: String, required: true },
  description:   { type: String, required: true },
  category: {
    type: String,
    enum: ['validation', 'skills', 'legal', 'finance', 'marketing', 'operations'],
    required: true,
  },
  resources:     [{ type: mongoose.Schema.Types.ObjectId, ref: 'Resource' }],
  estimatedDays: { type: Number, default: 7 },
  checklist:     [{ item: String, completed: { type: Boolean, default: false } }],
});

const roadmapSchema = new mongoose.Schema({
  businessIdea:  { type: mongoose.Schema.Types.ObjectId, ref: 'BusinessIdea', required: true },
  title:         { type: String, required: true },
  description:   { type: String },
  steps:         [roadmapStepSchema],
  totalDuration: { type: String, default: '3-6 months' },
  isApproved:    { type: Boolean, default: false },
  createdBy:     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('Roadmap', roadmapSchema);