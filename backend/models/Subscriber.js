const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const SubscriberSchema = new Schema({
  email: { type: String, unique: true },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Subscriber', SubscriberSchema);
