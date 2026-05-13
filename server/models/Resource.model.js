const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title:         { type: String, required: true },
  type:          { type: String, enum: ['video', 'article', 'checklist', 'template'], required: true },
  url:           { type: String, required: true },
  description:   { type: String },
  skillCategory: { type: String },
  uploadedBy:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isApproved:    { type: Boolean, default: false },
  views:         { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Resource', resourceSchema);