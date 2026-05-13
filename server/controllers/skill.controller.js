const Skill = require('../models/Skill.model');

// GET /api/skills
const getAllSkills = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    const skills = await Skill.find(filter);
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/skills  (admin only)
const createSkill = async (req, res) => {
  try {
    const skill = await Skill.create(req.body);
    res.status(201).json(skill);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllSkills, createSkill };