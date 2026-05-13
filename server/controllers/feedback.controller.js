const { Feedback } = require('../models/Supporting.models')

// POST /api/feedback
const submitFeedback = async (req, res) => {
  try {
    const { targetType, targetId, rating, comment } = req.body
    if (!rating || !comment) return res.status(400).json({ message: 'Rating and comment required' })

    const feedback = await Feedback.create({
      user: req.user._id,
      targetType,
      targetId,
      rating,
      comment,
    })
    res.status(201).json(feedback)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/feedback
const getAllFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
    res.json(feedback)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// PUT /api/feedback/:id/resolve
const resolveFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      { isResolved: true },
      { new: true }
    )
    res.json(feedback)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/feedback/my
const getMyFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find({ user: req.user._id })
      .sort({ createdAt: -1 })
    res.json(feedback)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

module.exports = { submitFeedback, getAllFeedback, resolveFeedback, getMyFeedback }