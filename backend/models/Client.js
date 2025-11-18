const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ClientSchema = new Schema({
  name: String,
  designation: String,
  description: String,
  image: String,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Client', ClientSchema);
