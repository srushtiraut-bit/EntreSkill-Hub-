const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, updateSkills, getUserProgress } = require('../controllers/user.controller');
const verifyToken = require('../middleware/verifyToken');

router.get('/profile/:id', verifyToken, getProfile);
router.put('/profile', verifyToken, updateProfile);
router.put('/skills', verifyToken, updateSkills);
router.get('/progress', verifyToken, getUserProgress);

module.exports = router;