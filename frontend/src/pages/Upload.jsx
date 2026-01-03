import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    setMessage('');

    try {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${user.token}`,
        },
      };

      await axios.post('http://localhost:5000/api/documents/upload', formData, config);
      setMessage('File uploaded successfully!');
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="upload-card">
        <h2>Upload Document</h2>
        <p className="upload-hint">Supported formats: PDF, TXT</p>
        <form onSubmit={handleSubmit} className="upload-form">
          <div className="file-drop-area" style={{position: 'relative'}}>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📄</div>
              <p style={{fontWeight: 600, color: 'var(--text-color)'}}>
                {file ? file.name : 'Click to select a document'}
              </p>
              <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem'}}>
                {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : 'PDF or TXT files supported'}
              </p>
            </div>
            <input 
              type="file" 
              onChange={handleFileChange} 
              accept=".pdf,.txt" 
              style={{
                opacity: 0, 
                position: 'absolute', 
                top: 0, 
                left: 0, 
                width: '100%', 
                height: '100%', 
                cursor: 'pointer'
              }} 
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={uploading || !file} style={{width: '100%', justifyContent: 'center'}}>
            {uploading ? 'Processing...' : 'Upload & Process'}
          </button>
        </form>
        {message && <div className={`message ${message.includes('success') ? 'success' : 'error'}`}>{message}</div>}
      </div>
    </div>
  );
};

export default Upload;
