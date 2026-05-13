const BusinessIdea = require('../models/BusinessIdea.model');
const Bookmark = require('../models/Bookmark.model');
const recommenderService = require('../services/recommender.service');
const User = require('../models/User.model');

// GET /api/ideas
const getIdeas = async (req, res) => {
  try {
    const { category, difficulty, search } = req.query;
    const filter = { isApproved: true };
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;
    if (search) filter.title = { $regex: search, $options: 'i' };

    const ideas = await BusinessIdea.find(filter).populate('requiredSkills');
    res.json(ideas);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/ideas/recommend
const getRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('skills');
    const ideas = await BusinessIdea.find({ isApproved: true }).populate('requiredSkills');
    const recommended = recommenderService.recommend(user, ideas);
    res.json(recommended);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/ideas/:id
const getIdeaById = async (req, res) => {
  try {
    const idea = await BusinessIdea.findById(req.params.id).populate('requiredSkills');
    if (!idea) return res.status(404).json({ message: 'Idea not found' });
    res.json(idea);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/ideas/:id/bookmark
const bookmarkIdea = async (req, res) => {
  try {
    const exists = await Bookmark.findOne({ user: req.user._id, idea: req.params.id });
    if (exists) {
      await Bookmark.deleteOne({ _id: exists._id });
      return res.json({ bookmarked: false, message: 'Bookmark removed' });
    }
    await Bookmark.create({ user: req.user._id, idea: req.params.id });
    res.json({ bookmarked: true, message: 'Bookmark added' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/ideas/bookmarks
const getBookmarks = async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user._id }).populate('idea');
    res.json(bookmarks.map(b => b.idea));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getIdeas, getRecommendations, getIdeaById, bookmarkIdea, getBookmarks };