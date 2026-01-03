const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy_key', // prevent crash if not set immediately
});

const getAIResponse = async (question, contextDocs) => {
  if (!process.env.OPENAI_API_KEY) {
    return "OpenAI API Key is missing in environment variables. Please configure it to get real answers.";
  }

  let contextText = "";
  contextDocs.forEach(doc => {
    contextText += `Document: ${doc.fileName}\nContent: ${doc.text}\n\n`;
  });

  try {
    const completion = await openai.chat.completions.create({
      messages: [
        { 
          role: "system", 
          content: `You are a helpful assistant. Answer the user's question based strictly on the provided context. 
          If the answer is not in the context, say "I cannot find the answer in the provided documents."
          Do not hallucinate.
          Format your answer clearly.` 
        },
        { role: "user", content: `Context:\n${contextText}\n\nQuestion: ${question}` }
      ],
      model: "gpt-3.5-turbo",
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error("AI Error:", error);
    
    // Check for quota error specifically
    if (error.code === 'insufficient_quota') {
       return "⚠️ **OpenAI Quota Exceeded**: The server cannot reach OpenAI to generate a real answer.\n\n" +
              "However, here is the raw context found from your documents:\n\n" + 
              (contextText.substring(0, 500) || "No text found in documents.") + 
              "\n\n...(real AI generation requires a paid API key)";
    }

    return "Error generating answer from AI. Please check your API key and quota.";
  }
};

module.exports = { getAIResponse };
