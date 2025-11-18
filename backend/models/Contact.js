const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ContactSchema = new Schema({
  fullName: String,
  email: String,
  phone: String,
  city: String,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Contact', ContactSchema);
