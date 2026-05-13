const express = require('express');
const router = express.Router();
const {
  getRoadmapByIdea,
  getRoadmapById,
  updateProgress,
  getProgressByRoadmap,
} = require('../controllers/roadmap.controller');
const verifyToken = require('../middleware/verifyToken');

router.get('/idea/:ideaId', getRoadmapByIdea);
router.get('/progress/:roadmapId', verifyToken, getProgressByRoadmap);
router.get('/:id', getRoadmapById);
router.post('/progress', verifyToken, updateProgress);

module.exports = router;