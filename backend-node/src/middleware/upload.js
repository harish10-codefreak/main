const multer = require('multer');
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');
const { v4: uuidv4 } = require('uuid');
const config = require('../config');

// Allowed MIME types
const fileFilter = (req, file, cb) => {
  if (config.allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Allowed: PNG, JPG, JPEG, GIF'), false);
  }
};

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '..', '..', 'uploads');
const thumbsDir  = path.join(uploadsDir, 'thumbnails');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
if (!fs.existsSync(thumbsDir))  fs.mkdirSync(thumbsDir,  { recursive: true });

// Local disk storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const uniqueName = `${uuidv4()}${ext}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: config.maxFileSize },
});

/**
 * Returns the public URL for a stored file.
 */
function getFileUrl(filename) {
  return `/uploads/${filename}`;
}

/**
 * Generates a 400×300 JPEG thumbnail using sharp.
 * Returns the thumbnail URL, or '' on failure.
 */
async function generateThumbnail(filename) {
  try {
    const ext = path.extname(filename).toLowerCase();
    // GIFs are not resized
    if (ext === '.gif') return getFileUrl(filename);

    const thumbName = `thumb_${filename.replace(/\.[^.]+$/, '')}.jpg`;
    const inputPath  = path.join(uploadsDir, filename);
    const outputPath = path.join(thumbsDir, thumbName);

    await sharp(inputPath)
      .resize(400, 300, { fit: 'cover' })
      .jpeg({ quality: 80 })
      .toFile(outputPath);

    return `/uploads/thumbnails/${thumbName}`;
  } catch (err) {
    console.error('Thumbnail error:', err.message);
    return '';
  }
}

module.exports = { upload, getFileUrl, generateThumbnail };
