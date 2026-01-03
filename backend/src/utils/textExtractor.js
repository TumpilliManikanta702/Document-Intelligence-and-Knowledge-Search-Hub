const fs = require('fs');
const pdf = require('pdf-parse');

const extractText = async (filePath, mimeType) => {
  try {
    console.log(`Extracting text from: ${filePath}, type: ${mimeType}`);
    if (mimeType === 'application/pdf') {
      const dataBuffer = fs.readFileSync(filePath);
      const data = await pdf(dataBuffer);
      return data.text;
    } else if (mimeType === 'text/plain') {
      const data = fs.readFileSync(filePath, 'utf8');
      return data;
    } else {
      throw new Error('Unsupported file type');
    }
  } catch (error) {
    console.error('Error extracting text:', error);
    throw error;
  }
};

module.exports = extractText;
