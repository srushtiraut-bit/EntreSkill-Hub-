const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/admin.controller');
const verifyToken = require('../middleware/verifyToken');
const roleGuard = require('../middleware/roleGuard');

// all admin routes protected
router.use(verifyToken, roleGuard('admin'));

router.get('/stats',                  getPlatformStats);
router.get('/users',                  getAllUsers);
router.delete('/users/:id',           deleteUser);
router.get('/ideas/pending',          getPendingIdeas);
router.put('/ideas/:id/approve',      approveIdea);
router.delete('/ideas/:id',           deleteIdea);
router.get('/resources/pending',      getPendingResources);
router.put('/resources/:id/approve',  approveResource);
router.get('/mentors/pending',        getPendingMentors);
router.put('/mentors/:id/verify',     verifyMentor);

module.exports = router;