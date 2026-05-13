const Roadmap = require('../models/Roadmap.model');
const Progress = require('../models/Progress.model');

// GET /api/roadmaps/idea/:ideaId
const getRoadmapByIdea = async (req, res) => {
  try {
    const roadmap = await Roadmap.findOne({
      businessIdea: req.params.ideaId,
      isApproved: true,
    }).populate('steps.resources');

    if (!roadmap) return res.status(404).json({ message: 'Roadmap not found for this idea' });
    res.json(roadmap);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/roadmaps/:id
const getRoadmapById = async (req, res) => {
  try {
    const roadmap = await Roadmap.findById(req.params.id)
      .populate('businessIdea')
      .populate('steps.resources');

    if (!roadmap) return res.status(404).json({ message: 'Roadmap not found' });
    res.json(roadmap);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/roadmaps/progress
const updateProgress = async (req, res) => {
  try {
    const { roadmapId, completedSteps, totalSteps } = req.body;

    const percent = Math.round((completedSteps.length / totalSteps) * 100);

    const progress = await Progress.findOneAndUpdate(
      { user: req.user._id, roadmap: roadmapId },
      {
        completedSteps,
        percentComplete: percent,
        lastUpdated: Date.now(),
      },
      { upsert: true, new: true }
    );

    res.json(progress);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/roadmaps/progress/:roadmapId
const getProgressByRoadmap = async (req, res) => {
  try {
    const progress = await Progress.findOne({
      user: req.user._id,
      roadmap: req.params.roadmapId,
    });

    if (!progress) return res.json({ completedSteps: [], percentComplete: 0 });
    res.json(progress);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getRoadmapByIdea, getRoadmapById, updateProgress, getProgressByRoadmap };