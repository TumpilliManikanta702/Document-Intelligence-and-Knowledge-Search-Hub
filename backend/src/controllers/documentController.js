const Document = require('../models/Document');
const extractText = require('../utils/textExtractor');
const fs = require('fs');

const uploadDocument = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  try {
    const { originalname, path: filePath, mimetype } = req.file;

    const text = await extractText(filePath, mimetype);

    const document = await Document.create({
      userId: req.user._id,
      fileName: originalname,
      extractedText: text,
      status: 'completed',
    });

    // We can keep the file or delete it. Since we stored extracted text, we might delete it to save space.
    // But keeping it is good for verifying. For this exercise, I'll leave it.
    
    res.status(201).json(document);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDocuments = async (req, res) => {
  try {
    const documents = await Document.find({ userId: req.user._id }).select('-extractedText').sort({ createdAt: -1 });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDocumentById = async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);

    if (document && document.userId.toString() === req.user._id.toString()) {
      res.json(document);
    } else {
      res.status(404).json({ message: 'Document not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { uploadDocument, getDocuments, getDocumentById };
