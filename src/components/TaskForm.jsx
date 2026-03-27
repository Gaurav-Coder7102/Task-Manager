import { useEffect, useState } from 'react';

const initialState = {
  title: '',
  description: '',
  status: 'pending',
  priority: 'medium'
};

export default function TaskForm({ onSubmit, initialTask, onCancel }) {
  const [form, setForm] = useState(initialTask || initialState);

  useEffect(() => {
    setForm(initialTask || initialState);
  }, [initialTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSubmit(form);
    if (!initialTask) {
      setForm(initialState);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">
        {initialTask ? 'Edit Task' : 'Add New Task'}
      </h2>
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>
            Title
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Task title"
              required
            />
          </label>
        </div>
        <div className="form-row">
          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Short description"
              rows={3}
            />
          </label>
        </div>
        <div className="form-row two-columns">
          <label>
            Status
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </label>
          <label>
            Priority
            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {initialTask ? 'Save Changes' : 'Add Task'}
          </button>
          {initialTask && (
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-ghost"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

