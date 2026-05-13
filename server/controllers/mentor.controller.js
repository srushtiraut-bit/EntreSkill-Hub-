const Mentor = require('../models/Mentor.model');
const User = require('../models/User.model');
const Feedback = require('../models/Feedback.model');

// GET /api/mentors
const getMentors = async (req, res) => {
  try {
    const { expertise, search } = req.query;
    let mentors = await Mentor.find({ isVerified: true })
      .populate('user', 'name email profilePic bio location');

    if (expertise) {
      mentors = mentors.filter(m =>
        m.expertise.some(e => e.toLowerCase().includes(expertise.toLowerCase()))
      );
    }

    if (search) {
      mentors = mentors.filter(m =>
        m.user.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    res.json(mentors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/mentors/:id
const getMentorById = async (req, res) => {
  try {
    const mentor = await Mentor.findById(req.params.id)
      .populate('user', 'name email profilePic bio location');
    if (!mentor) return res.status(404).json({ message: 'Mentor not found' });
    res.json(mentor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/mentors/apply
const applyAsMentor = async (req, res) => {
  try {
    const exists = await Mentor.findOne({ user: req.user._id });
    if (exists) return res.status(400).json({ message: 'You have already applied as a mentor' });

    const mentor = await Mentor.create({
      user: req.user._id,
      ...req.body,
    });

    // update user role to mentor
    await User.findByIdAndUpdate(req.user._id, { role: 'mentor' });

    res.status(201).json(mentor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/mentors/:id/feedback
const submitFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.create({
      user: req.user._id,
      targetType: 'mentor',
      targetId: req.params.id,
      rating: req.body.rating,
      comment: req.body.comment,
    });

    // recalculate mentor rating
    const allFeedback = await Feedback.find({
      targetType: 'mentor',
      targetId: req.params.id,
    });
    const avgRating = allFeedback.reduce((sum, f) => sum + f.rating, 0) / allFeedback.length;
    await Mentor.findByIdAndUpdate(req.params.id, { rating: avgRating.toFixed(1) });

    res.status(201).json(feedback);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getMentors, getMentorById, applyAsMentor, submitFeedback };