const dotenv = require('dotenv');
dotenv.config();
module.exports = {
  MONGO: process.env.MONGO || 'mongodb://127.0.0.1:27017/flipr',
  PORT: process.env.PORT || 5000,
  UPLOAD_DIR: process.env.UPLOAD_DIR || 'uploads'
};
