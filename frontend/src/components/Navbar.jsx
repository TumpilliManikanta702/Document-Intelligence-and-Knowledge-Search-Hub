import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">📄</span> DocHub AI
        </Link>
        <div className="navbar-menu">
          {user ? (
            <>
              <Link to="/dashboard" className={`nav-item ${isActive('/dashboard')}`}>Dashboard</Link>
              <Link to="/upload" className={`nav-item ${isActive('/upload')}`}>Upload</Link>
              <Link to="/chat" className={`nav-item ${isActive('/chat')}`}>Chat</Link>
              <div className="nav-user">
                <span style={{marginRight: '0.5rem'}}>👤</span>
                {user.name}
              </div>
              <button onClick={handleLogout} className="btn btn-outline" style={{marginLeft: '1rem', padding: '0.4rem 1rem'}}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={`nav-item ${isActive('/login')}`}>Login</Link>
              <Link to="/register" className="btn btn-primary">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
