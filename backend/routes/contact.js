const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
router.post('/', async (req, res) => {
  const { fullName, email, phone, city } = req.body;
  const c = new Contact({ fullName, email, phone, city });
  await c.save();
  res.json({ ok: true });
});
router.get('/', async (req, res) => {
  const list = await Contact.find().sort({ createdAt: -1 });
  res.json(list);
});
module.exports = router;
