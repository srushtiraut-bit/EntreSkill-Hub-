const User = require('../models/User.model');
const BusinessIdea = require('../models/BusinessIdea.model');
const Roadmap = require('../models/Roadmap.model');
const Mentor = require('../models/Mentor.model');
const { Resource, Feedback } = require('../models/Supporting.models');

// GET /api/admin/stats
const getPlatformStats = async (req, res) => {
  try {
    const [users, ideas, mentors, resources] = await Promise.all([
      User.countDocuments(),
      BusinessIdea.countDocuments({ isApproved: true }),
      Mentor.countDocuments({ isVerified: true }),
      Resource.countDocuments({ isApproved: true }),
    ]);
    res.json({ users, ideas, mentors, resources });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/admin/users/:id
const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/ideas/pending
const getPendingIdeas = async (req, res) => {
  try {
    const ideas = await BusinessIdea.find({ isApproved: false }).populate('requiredSkills');
    res.json(ideas);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/admin/ideas/:id/approve
const approveIdea = async (req, res) => {
  try {
    const idea = await BusinessIdea.findByIdAndUpdate(
      req.params.id,
      { isApproved: true },
      { new: true }
    );
    res.json(idea);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/admin/ideas/:id
const deleteIdea = async (req, res) => {
  try {
    await BusinessIdea.findByIdAndDelete(req.params.id);
    res.json({ message: 'Idea deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/resources/pending
const getPendingResources = async (req, res) => {
  try {
    const resources = await Resource.find({ isApproved: false }).populate('uploadedBy', 'name');
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/admin/resources/:id/approve
const approveResource = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      { isApproved: true },
      { new: true }
    );
    res.json(resource);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/mentors/pending
const getPendingMentors = async (req, res) => {
  try {
    const mentors = await Mentor.find({ isVerified: false }).populate('user', 'name email');
    res.json(mentors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/admin/mentors/:id/verify
const verifyMentor = async (req, res) => {
  try {
    const mentor = await Mentor.findByIdAndUpdate(
      req.params.id,
      { isVerified: true },
      { new: true }
    );
    res.json(mentor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getPlatformStats,
  getAllUsers,
  deleteUser,
  getPendingIdeas,
  approveIdea,
  deleteIdea,
  getPendingResources,
  approveResource,
  getPendingMentors,
  verifyMentor,
};