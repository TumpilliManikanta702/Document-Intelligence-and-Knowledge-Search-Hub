const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  fileName: {
    type: String,
    required: true,
  },
  extractedText: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['processing', 'completed'],
    default: 'processing',
  },
}, {
  timestamps: true,
});

// Index for text search
documentSchema.index({ extractedText: 'text', fileName: 'text' });

const Document = mongoose.model('Document', documentSchema);

module.exports = Document;
