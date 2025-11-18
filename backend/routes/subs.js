const express = require('express');
const router = express.Router();
const Subscriber = require('../models/Subscriber');
router.post('/', async (req, res) => {
  const { email } = req.body;
  try {
    const s = new Subscriber({ email });
    await s.save();
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: 'already exists' });
  }
});
router.get('/', async (req, res) => {
  const list = await Subscriber.find().sort({ createdAt: -1 });
  res.json(list);
});
module.exports = router;
