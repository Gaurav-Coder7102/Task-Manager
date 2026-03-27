import { Link } from 'react-router-dom';

export default function TaskList({ tasks, onEdit, onDelete }) {
  if (!tasks.length) {
    return <p className="empty-state">No tasks match your filters.</p>;
  }

  return (
    <div className="card">
      <table className="table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Priority</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>
                <Link to={`/tasks/${task.id}`} className="link">
                  {task.title}
                </Link>
              </td>
              <td>
                <span className={`badge badge-${task.status}`}>
                  {task.status}
                </span>
              </td>
              <td>
                <span className={`badge badge-priority-${task.priority}`}>
                  {task.priority}
                </span>
              </td>
              <td className="table-actions">
                <button
                  className="btn btn-ghost small"
                  onClick={() => onEdit(task)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger small"
                  onClick={() => onDelete(task.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

