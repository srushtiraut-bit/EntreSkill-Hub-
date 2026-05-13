const express = require('express');
const router = express.Router();
const {
  getResources,
  getResourceById,
  createResource,
  deleteResource,
} = require('../controllers/resource.controller');
const verifyToken = require('../middleware/verifyToken');
const roleGuard = require('../middleware/roleGuard');

router.get('/', getResources);
router.get('/:id', getResourceById);
router.post('/', verifyToken, roleGuard('mentor', 'admin'), createResource);
router.delete('/:id', verifyToken, roleGuard('admin'), deleteResource);

module.exports = router;