const Session = require('../models/Session.model')
const Mentor  = require('../models/Mentor.model')

// POST /api/sessions/book
const bookSession = async (req, res) => {
  try {
    const { mentorId, topic, message, scheduledAt } = req.body
    if (!mentorId || !topic) return res.status(400).json({ message: 'Mentor and topic required' })

    const mentor = await Mentor.findById(mentorId)
    if (!mentor) return res.status(404).json({ message: 'Mentor not found' })

    const session = await Session.create({
      mentor:      mentorId,
      mentee:      req.user._id,
      topic,
      message,
      scheduledAt,
    })

    // increment mentor total sessions
    await Mentor.findByIdAndUpdate(mentorId, { $inc: { totalSessions: 1 } })

    res.status(201).json(session)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/sessions/my
const getMySessions = async (req, res) => {
  try {
    const sessions = await Session.find({ mentee: req.user._id })
      .populate({ path: 'mentor', populate: { path: 'user', select: 'name email' } })
      .sort({ createdAt: -1 })
    res.json(sessions)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/sessions/mentor
const getMentorSessions = async (req, res) => {
  try {
    const mentor = await Mentor.findOne({ user: req.user._id })
    if (!mentor) return res.status(404).json({ message: 'Mentor profile not found' })

    const sessions = await Session.find({ mentor: mentor._id })
      .populate('mentee', 'name email location')
      .sort({ createdAt: -1 })
    res.json(sessions)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// PUT /api/sessions/:id/status
const updateSessionStatus = async (req, res) => {
  try {
    const session = await Session.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    )
    res.json(session)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/sessions/all (admin)
const getAllSessions = async (req, res) => {
  try {
    const sessions = await Session.find()
      .populate({ path: 'mentor', populate: { path: 'user', select: 'name' } })
      .populate('mentee', 'name email')
      .sort({ createdAt: -1 })
    res.json(sessions)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

module.exports = { bookSession, getMySessions, getMentorSessions, updateSessionStatus, getAllSessions }