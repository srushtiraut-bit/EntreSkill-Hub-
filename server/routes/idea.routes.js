const express = require('express');
const router = express.Router();
const { getIdeas, getRecommendations, getIdeaById, bookmarkIdea, getBookmarks } = require('../controllers/idea.controller');
const verifyToken = require('../middleware/verifyToken');

router.get('/', getIdeas);
router.get('/recommend', verifyToken, getRecommendations);
router.get('/bookmarks', verifyToken, getBookmarks);
router.get('/:id', getIdeaById);
router.post('/:id/bookmark', verifyToken, bookmarkIdea);

module.exports = router;