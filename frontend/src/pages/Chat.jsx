import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Chat = () => {
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const bottomRef = useRef(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const fetchHistory = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/chat/history', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      // API returns newest first, we want oldest first for chat flow
      setHistory(data.reverse()); 
    } catch (error) {
      console.error(error);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const currentQuery = query;
    setQuery('');
    setLoading(true);

    // Add temporary message
    const tempId = Date.now();
    setHistory(prev => [...prev, { _id: tempId, question: currentQuery, answer: 'Thinking...', loading: true }]);

    try {
      const { data } = await axios.post('http://localhost:5000/api/chat/query', 
        { question: currentQuery },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      
      setHistory(prev => prev.map(item => 
        item._id === tempId ? data : item
      ));
    } catch (error) {
      setHistory(prev => prev.map(item => 
        item._id === tempId ? { ...item, answer: 'Error: ' + (error.response?.data?.message || error.message), loading: false } : item
      ));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-page">
      <div className="chat-window">
        {history.length === 0 && (
          <div className="empty-chat">
            <h3>Ask questions about your documents</h3>
            <p>Upload documents first, then ask anything!</p>
          </div>
        )}
        {history.map((msg, index) => (
          <div key={index} className="chat-thread">
            <div className="chat-message user-message">
              <div className="message-content">{msg.question}</div>
              <div className="message-avatar user-avatar">👤</div>
            </div>
            <div className="chat-message ai-message">
              <div className="message-avatar ai-avatar">🤖</div>
              <div className="message-content">
                {msg.loading ? (
                  <div className="typing">
                    <span></span><span></span><span></span>
                  </div>
                ) : (
                  <>
                    <div className="answer-text">{msg.answer}</div>
                    {msg.references && msg.references.length > 0 && (
                      <div className="references-section">
                        <h4>Sources:</h4>
                        <ul>
                          {msg.references.map((ref, i) => (
                            <li key={i} className="reference-item">
                              <span className="ref-doc">📄 {ref.documentName}</span>
                              <p className="ref-excerpt">"{ref.excerpt}"</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="chat-input-container">
        <form onSubmit={handleSend} className="chat-input-wrapper">
          <input
            type="text"
            className="chat-input"
            placeholder="Ask a question about your documents..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={loading}
          />
          <button type="submit" className="btn btn-primary" disabled={loading || !query.trim()}>
            {loading ? 'Thinking...' : 'Send'}
          </button>
        </form>
      </div>
    </div>
  );
};


export default Chat;
