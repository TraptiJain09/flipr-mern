const express = require('express');
const router = express.Router();
const Client = require('../models/Client');
const { upload, processAndSave } = require('../utils/imageHandler');
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const file = req.file;
    let imagePath = '';
    if (file) {
      const filename = `client-${Date.now()}.jpg`;
      await processAndSave(file.buffer, filename);
      imagePath = filename;
    }
    const c = new Client({ name: req.body.name, designation: req.body.designation, description: req.body.description, image: imagePath });
    await c.save();
    res.json(c);
  } catch (e) {
    res.status(500).json({ error: 'server error' });
  }
});
router.get('/', async (req, res) => {
  const list = await Client.find().sort({ createdAt: -1 });
  res.json(list);
});
router.delete('/:id', async (req, res) => {
  await Client.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});
module.exports = router;
