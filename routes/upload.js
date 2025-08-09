const express = require('express');
const router = express.Router();
const cloudinary = require('../utils/cloudinary');
const streamifier = require('streamifier');
const multer = require('multer');
const upload = multer();

// Upload image buffer to Cloudinary
router.post('/image', upload.single('file'), async (req, res) => {
  try {
    const buffer = req.file.buffer;
    let stream = cloudinary.uploader.upload_stream({ folder: 'nrfashions' }, (error, result) => {
      if (error) return res.status(500).json({ error });
      res.json({ url: result.secure_url });
    });
    streamifier.createReadStream(buffer).pipe(stream);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
