import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [documents, setDocuments] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        const { data } = await axios.get('http://localhost:5000/api/documents', config);
        setDocuments(data);
      } catch (error) {
        console.error(error);
      }
    };

    if (user) {
      fetchDocuments();
    }
  }, [user]);

  return (
    <div className="page-container animate-fade-in">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Welcome back, {user?.name.split(' ')[0]}! 👋</h1>
          <p>Manage your documents and get intelligent insights instantly.</p>
          <div style={{marginTop: '2rem'}}>
             <Link to="/upload" className="btn" style={{backgroundColor: 'white', color: 'var(--primary-color)'}}>
               Upload New Document
             </Link>
             <Link to="/chat" className="btn btn-outline" style={{marginLeft: '1rem', color: 'white', borderColor: 'rgba(255,255,255,0.3)'}}>
               Start Chatting
             </Link>
          </div>
        </div>
        <div className="hero-pattern"></div>
      </div>

      <div className="section-header">
        <div className="section-title">
          <span>📂</span> Recent Documents
        </div>
      </div>
      
      {documents.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📁</div>
          <h3>No documents yet</h3>
          <p>Upload your first document to start analyzing content with AI.</p>
          <Link to="/upload" className="btn btn-primary">Upload Document</Link>
        </div>
      ) : (
        <div className="document-grid">
          {documents.map((doc) => (
            <div key={doc._id} className="document-card">
              <div className="doc-icon">
                {doc.fileType === 'application/pdf' ? '📕' : '📝'}
              </div>
              <div className="doc-info">
                <h3>{doc.fileName}</h3>
                <div className="doc-meta">
                  <span>📅 {new Date(doc.createdAt).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{Math.round(doc.fileSize / 1024)} KB</span>
                </div>
                <span className={`status-badge ${doc.status}`}>{doc.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
