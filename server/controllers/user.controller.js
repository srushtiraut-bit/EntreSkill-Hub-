const User = require('../models/User.model');
const Progress = require('../models/Progress.model');

// GET /api/users/profile/:id
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .populate('skills')
      .select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/users/profile
const updateProfile = async (req, res) => {
  try {
    const { name, bio, location, profilePic } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, bio, location, profilePic },
      { new: true }
    ).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/users/skills
const updateSkills = async (req, res) => {
  try {
    const { skills, interests } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { skills, interests },
      { new: true }
    ).populate('skills');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/users/progress
const getUserProgress = async (req, res) => {
  try {
    const progress = await Progress.find({ user: req.user._id })
      .populate('roadmap');
    res.json(progress);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getProfile, updateProfile, updateSkills, getUserProgress };