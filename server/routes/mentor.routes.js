const express = require('express');
const router = express.Router();
const {
  getMentors,
  getMentorById,
  applyAsMentor,
  submitFeedback,
} = require('../controllers/mentor.controller');
const verifyToken = require('../middleware/verifyToken');

router.get('/', getMentors);
router.get('/:id', getMentorById);
router.post('/apply', verifyToken, applyAsMentor);
router.post('/:id/feedback', verifyToken, submitFeedback);

module.exports = router;