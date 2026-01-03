const Document = require('../models/Document');
const ChatHistory = require('../models/ChatHistory');
const { getAIResponse } = require('../utils/ai');

const queryChat = async (req, res) => {
  const { question } = req.body;

  if (!question) {
    return res.status(400).json({ message: 'Question is required' });
  }

  try {
    // 1. Search relevant documents using MongoDB Text Search
    const documents = await Document.find(
      { $text: { $search: question }, userId: req.user._id },
      { score: { $meta: "textScore" } }
    )
    .sort({ score: { $meta: "textScore" } })
    .limit(3);

    console.log("Found documents:", documents.length);
    documents.forEach(d => console.log(`Doc: ${d.fileName}, Text Length: ${d.extractedText?.length}`));

    // Fallback: if no text match, and user has few docs, maybe include them?
    // For now, if no docs match, we return empty context.
    
    const contextDocs = documents.map(doc => ({
      fileName: doc.fileName,
      text: doc.extractedText.substring(0, 3000) // Increase limit slightly
    }));

    let answer;
    let references = [];

    if (contextDocs.length === 0) {
      answer = "I couldn't find any relevant documents to answer your question.";
    } else {
      answer = await getAIResponse(question, contextDocs);
      
      // Construct references
      references = contextDocs.map(doc => ({
        documentName: doc.fileName,
        excerpt: doc.text.substring(0, 100) + "..." // Simple excerpt for UI
      }));
    }

    const chatEntry = await ChatHistory.create({
      userId: req.user._id,
      question,
      answer,
      references
    });

    res.json(chatEntry);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await ChatHistory.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { queryChat, getHistory };
