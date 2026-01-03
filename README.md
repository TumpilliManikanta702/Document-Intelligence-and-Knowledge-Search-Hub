# Document Intelligence and Knowledge Search Hub

A production-ready MERN stack application that allows users to upload documents (PDF, TXT) and perform RAG-based (Retrieval-Augmented Generation) chat queries against them.

## 🚀 Features

- **Authentication**: Secure Signup & Login with JWT and Bcrypt.
- **Document Management**: Upload, process, and store PDF/TXT files.
- **Intelligent Processing**: Extracts text from documents using `pdf-parse`.
- **RAG Chat Interface**: Chat with your documents using OpenAI/Gemini logic.
- **Evidence-Based Answers**: AI responses cite specific documents as references.
- **History**: View past queries and answers.
- **Clean Architecture**: Separation of concerns (Controllers, Models, Routes, Utils).
- **Responsive UI**: Built with React and Plain CSS (No UI libraries).

## 🛠 Tech Stack

**Frontend:**
- React.js (Vite)
- Plain CSS (Flexbox/Grid)
- Axios
- React Router DOM
- Context API

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose
- JWT (JSON Web Tokens)
- Multer (File Uploads)
- pdf-parse (Text Extraction)
- OpenAI API (Integration)

## 📂 Folder Structure

```
/backend
  /src
    /config       # Database configuration
    /controllers  # Route controllers (Auth, Document, Chat)
    /middleware   # Auth & Upload middleware
    /models       # Mongoose Schemas (User, Document, ChatHistory)
    /routes       # API Routes
    /utils        # Helpers (AI, Text Extraction, Token)
    server.js     # Entry point
  .env            # Environment variables

/frontend
  /src
    /components   # Reusable components (Navbar)
    /context      # Global State (Auth)
    /pages        # Views (Login, Dashboard, Chat, etc.)
    App.jsx       # Main App Component
    index.css     # Global Styles
```

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (Local or Atlas)

### 1. Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   - Rename or create `.env` file in `backend/` root.
   - Add the following:
     ```env
     PORT=5000
     MONGO_URI=mongodb://localhost:27017/doc_intelligence_hub
     JWT_SECRET=your_secure_jwt_secret
     OPENAI_API_KEY=your_openai_api_key
     ```
4. Start the server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173` in your browser.

## 🤖 AI API Setup

This project uses OpenAI's API for generating answers. 
1. Get an API Key from [OpenAI Platform](https://platform.openai.com/).
2. Add it to `backend/.env` as `OPENAI_API_KEY`.
3. Ensure your account has credits/quota.

## ⚠️ Known Limitations

- **Text Search**: Currently uses MongoDB Text Search. For large-scale production, a Vector Database (Pinecone/Weaviate) would be more accurate for semantic retrieval.
- **File Parsing**: Only supports PDF and TXT. OCR for images/scanned PDFs is not implemented.
- **Context Window**: Truncates large documents to fit standard token limits.

## 🔮 Future Improvements

- Implement Vector Embeddings for better RAG accuracy.
- Add support for DOCX and Image files (OCR).
- Add specific document selection for chat context.
- Implement streaming responses for Chat UI.

---
**Author**: Senior Full-Stack Engineer & AI Architect
