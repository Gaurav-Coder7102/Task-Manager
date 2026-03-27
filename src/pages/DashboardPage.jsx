import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { useTasks } from '../hooks/useTasks.js';

export default function DashboardPage() {
  const { user } = useAuth();
  const { tasks } = useTasks();

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === 'completed').length;
  const pending = total - completed;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="text-muted">
            Overview of your tasks, {user?.username}.
          </p>
        </div>
        <Link to="/tasks" className="btn btn-primary">
          Go to Tasks
        </Link>
      </div>

      <div className="grid three-columns">
        <div className="card stat-card">
          <span className="stat-label">Total tasks</span>
          <span className="stat-value">{total}</span>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Completed</span>
          <span className="stat-value">{completed}</span>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Pending</span>
          <span className="stat-value">{pending}</span>
        </div>
      </div>
    </div>
  );
}

