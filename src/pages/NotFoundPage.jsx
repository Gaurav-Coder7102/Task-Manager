import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="page page-center">
      <div className="card not-found-card">
        <h1>404</h1>
        <p className="text-muted">The page you are looking for was not found.</p>
        <Link to="/" className="btn btn-primary">
          Go home
        </Link>
      </div>
    </div>
  );
}

