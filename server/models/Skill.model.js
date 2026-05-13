const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  category: {
    type: String,
    enum: ['handcraft', 'food', 'digital', 'repair', 'fashion', 'education', 'agriculture', 'other'],
    required: true,
  },
  tags: [{ type: String }],
  icon: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Skill', skillSchema);