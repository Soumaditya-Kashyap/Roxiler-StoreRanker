import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import './Layout.css';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout">
      <header className="navbar">
        <div className="navbar-brand">
          <Link to="/">StoreRanker</Link>
        </div>
        {user && (
          <nav className="navbar-links">
            <span className="navbar-user">{user.name} ({user.role})</span>
            <Link to="/change-password">Change Password</Link>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </nav>
        )}
      </header>
      <main className="main-content">{children}</main>
    </div>
  );
}
