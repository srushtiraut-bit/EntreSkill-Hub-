const Resource = require('../models/Resource.model');

// GET /api/resources
const getResources = async (req, res) => {
  try {
    const { type, category, search } = req.query;
    const filter = { isApproved: true };

    if (type) filter.type = type;
    if (category) filter.skillCategory = category;
    if (search) filter.title = { $regex: search, $options: 'i' };

    const resources = await Resource.find(filter).populate('uploadedBy', 'name email');
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/resources/:id
const getResourceById = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id).populate('uploadedBy', 'name');
    if (!resource) return res.status(404).json({ message: 'Resource not found' });

    // increment view count
    resource.views += 1;
    await resource.save();

    res.json(resource);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/resources
const createResource = async (req, res) => {
  try {
    const resource = await Resource.create({
      ...req.body,
      uploadedBy: req.user._id,
    });
    res.status(201).json(resource);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/resources/:id  (admin only)
const deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    res.json({ message: 'Resource deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getResources, getResourceById, createResource, deleteResource };