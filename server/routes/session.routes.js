const express = require('express')
const router  = express.Router()
const {
  bookSession,
  getMySessions,
  getMentorSessions,
  updateSessionStatus,
  getAllSessions,
} = require('../controllers/session.controller')
const verifyToken = require('../middleware/verifyToken')
const roleGuard   = require('../middleware/roleGuard')

router.post('/book',        verifyToken,                     bookSession)
router.get('/my',           verifyToken,                     getMySessions)
router.get('/mentor',       verifyToken, roleGuard('mentor'), getMentorSessions)
router.put('/:id/status',   verifyToken, roleGuard('mentor'), updateSessionStatus)
router.get('/all',          verifyToken, roleGuard('admin'),  getAllSessions)

module.exports = router