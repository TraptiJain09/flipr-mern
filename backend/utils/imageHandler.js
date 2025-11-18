const multer = require('multer');
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');
const { UPLOAD_DIR } = require('../config');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });
const storage = multer.memoryStorage();
const upload = multer({ storage });
async function processAndSave(buffer, filename, width = 450, height = 350) {
  const outPath = path.join(UPLOAD_DIR, filename);
  await sharp(buffer).resize(width, height, { fit: 'cover' }).toFile(outPath);
  return outPath;
}
module.exports = { upload, processAndSave };
