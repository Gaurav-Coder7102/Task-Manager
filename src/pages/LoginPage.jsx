import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = login(username, password);
    if (!ok) {
      setError('Please enter a username.');
      return;
    }
    navigate('/dashboard');
  };

  return (
    <div className="page page-center">
      <div className="auth-card">
        <h1>Welcome back</h1>
        <p className="text-muted">Login to manage your tasks.</p>
        <form className="form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Username
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Your name"
              />
            </label>
          </div>
          <div className="form-row">
            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Just for demo 🙂"
              />
            </label>
          </div>
          {error && <p className="error-text">{error}</p>}
          <button type="submit" className="btn btn-primary full-width">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

