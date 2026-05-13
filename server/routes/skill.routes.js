const express = require('express')
const router  = express.Router()
const { getAllSkills, createSkill } = require('../controllers/skill.controller')
const verifyToken = require('../middleware/verifyToken')
const roleGuard   = require('../middleware/roleGuard')
const Skill       = require('../models/Skill.model')

// GET /api/skills
router.get('/', getAllSkills)

// POST /api/skills  (admin only)
router.post('/', verifyToken, roleGuard('admin'), createSkill)

// POST /api/skills/custom  (any logged in user)
router.post('/custom', verifyToken, async (req, res) => {
  try {
    const { name, category } = req.body
    if (!name) return res.status(400).json({ message: 'Skill name required' })

    // check if already exists (case insensitive)
    let skill = await Skill.findOne({
      name: { $regex: new RegExp(`^${name}$`, 'i') }
    })

    if (!skill) {
      skill = await Skill.create({
        name:     name.trim(),
        category: category || 'other',
        tags:     [],
      })
    }

    res.status(201).json(skill)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router