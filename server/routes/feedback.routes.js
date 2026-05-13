const express = require('express')
const router  = express.Router()
const {
  submitFeedback,
  getAllFeedback,
  resolveFeedback,
  getMyFeedback,
} = require('../controllers/feedback.controller')
const verifyToken = require('../middleware/verifyToken')
const roleGuard   = require('../middleware/roleGuard')

router.post('/',              verifyToken,                        submitFeedback)
router.get('/my',             verifyToken,                        getMyFeedback)
router.get('/',               verifyToken, roleGuard('admin'),    getAllFeedback)
router.put('/:id/resolve',    verifyToken, roleGuard('admin'),    resolveFeedback)

module.exports = router