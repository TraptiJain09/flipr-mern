const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const { upload, processAndSave } = require('../utils/imageHandler');
const path = require('path');
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const file = req.file;
    let imagePath = '';
    if (file) {
      const filename = `project-${Date.now()}.jpg`;
      await processAndSave(file.buffer, filename);
      imagePath = filename;
    }
    const p = new Project({ name: req.body.name, description: req.body.description, image: imagePath });
    await p.save();
    res.json(p);
  } catch (e) {
    res.status(500).json({ error: 'server error' });
  }
});
router.get('/', async (req, res) => {
  const list = await Project.find().sort({ createdAt: -1 });
  res.json(list);
});
router.delete('/:id', async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});
module.exports = router;
