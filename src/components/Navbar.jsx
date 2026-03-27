import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isAuthRoute = ['/login'].includes(location.pathname);

  return (
    <header className="navbar">
      <div className="navbar-left">
        <span className="navbar-logo">Task Manager</span>
        {isAuthenticated && !isAuthRoute && (
          <nav className="navbar-links">
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/tasks">Tasks</Link>
          </nav>
        )}
      </div>
      <div className="navbar-right">
        {isAuthenticated && user ? (
          <>
            <span className="navbar-user">Hi, {user.username}</span>
            <button className="btn btn-ghost" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="btn btn-primary">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}

