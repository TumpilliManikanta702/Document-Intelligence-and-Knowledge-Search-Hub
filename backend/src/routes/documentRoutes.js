const express = require('express');
const router = express.Router();
const multer = require('multer');
const { protect } = require('../middleware/authMiddleware');
const { uploadDocument, getDocuments, getDocumentById } = require('../controllers/documentController');
const path = require('path');

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename(req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ 
  storage,
  fileFilter: function (req, file, cb) {
    // Log for debugging
    console.log("Uploading file:", file.originalname, "Mimetype:", file.mimetype);

    const filetypes = /pdf|text|plain|txt/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    
    // Some browsers/OS send text/plain for .txt, others might vary.
    // Application/pdf is standard.
    if (extname) {
      return cb(null, true);
    } else {
      cb(new Error('Error: PDF or TXT files only!'));
    }
  }
});

router.post('/upload', protect, upload.single('file'), uploadDocument);
router.get('/', protect, getDocuments);
router.get('/:id', protect, getDocumentById);

module.exports = router;
