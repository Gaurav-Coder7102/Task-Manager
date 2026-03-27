import { useMemo } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks.js';

export default function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, deleteTask } = useTasks();

  const task = useMemo(() => tasks.find((t) => t.id === id), [tasks, id]);

  if (!task) {
    return (
      <div className="page">
        <p className="error-text">Task not found.</p>
        <Link to="/tasks" className="btn btn-primary">
          Back to Tasks
        </Link>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Delete this task?')) {
      deleteTask(task.id);
      navigate('/tasks');
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>{task.title}</h1>
          <p className="text-muted">Task details</p>
        </div>
        <Link to="/tasks" className="btn btn-ghost">
          Back to Tasks
        </Link>
      </div>
      <div className="card">
        <div className="task-detail-meta">
          <span className={`badge badge-${task.status}`}>{task.status}</span>
          <span className={`badge badge-priority-${task.priority}`}>
            {task.priority} priority
          </span>
        </div>
        <p className="task-detail-description">
          {task.description || 'No description provided.'}
        </p>
        <div className="form-actions">
          <button className="btn btn-danger" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

