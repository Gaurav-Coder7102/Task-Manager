import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useFetch } from '../hooks/useFetch.js';

const TasksContext = createContext(null);

const mapApiTodoToTask = (todo) => ({
  id: String(todo.id),
  title: todo.title,
  description: todo.title,
  status: todo.completed ? 'completed' : 'pending',
  priority: ['low', 'medium', 'high'][todo.id % 3]
});

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const { data, error, loading } = useFetch(
    'https://jsonplaceholder.typicode.com/todos?_limit=20'
  );

  useEffect(() => {
    if (data && Array.isArray(data)) {
      setTasks(data.map(mapApiTodoToTask));
    }
  }, [data]);

  const addTask = (task) => {
    setTasks((prev) => [
      ...prev,
      {
        ...task,
        id: crypto.randomUUID()
      }
    ]);
  };

  const updateTask = (id, updates) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const value = useMemo(
    () => ({
      tasks,
      loading,
      error,
      addTask,
      updateTask,
      deleteTask,
      statusFilter,
      setStatusFilter,
      searchTerm,
      setSearchTerm
    }),
    [tasks, loading, error, statusFilter, searchTerm]
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasksContext() {
  const ctx = useContext(TasksContext);
  if (!ctx) {
    throw new Error('useTasksContext must be used within TasksProvider');
  }
  return ctx;
}

