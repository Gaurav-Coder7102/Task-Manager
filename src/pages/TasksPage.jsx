import { useState } from 'react';
import { useTasks } from '../hooks/useTasks.js';
import TaskList from '../components/TaskList.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskFilters from '../components/TaskFilters.jsx';

export default function TasksPage() {
  const {
    filteredTasks,
    loading,
    error,
    addTask,
    updateTask,
    deleteTask,
    statusFilter,
    setStatusFilter,
    searchTerm,
    setSearchTerm
  } = useTasks();

  const [editingTask, setEditingTask] = useState(null);

  const handleCreate = (task) => {
    addTask(task);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
  };

  const handleUpdate = (task) => {
    updateTask(task.id, task);
    setEditingTask(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this task?')) {
      deleteTask(id);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Tasks</h1>
          <p className="text-muted">
            Create, edit, filter and search your tasks.
          </p>
        </div>
      </div>

      <TaskFilters
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      {loading && <p className="info-text">Loading tasks...</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="grid two-columns">
        <TaskForm
          onSubmit={editingTask ? handleUpdate : handleCreate}
          initialTask={editingTask}
          onCancel={() => setEditingTask(null)}
        />
        <TaskList
          tasks={filteredTasks}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

