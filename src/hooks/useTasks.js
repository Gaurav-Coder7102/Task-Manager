import { useMemo } from 'react';
import { useTasksContext } from '../context/TasksContext.jsx';
import { useDebounce } from './useDebounce.js';

export function useTasks() {
  const {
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
  } = useTasksContext();

  const debouncedSearch = useDebounce(searchTerm, 300);

  const filteredTasks = useMemo(() => {
    let result = tasks;

    if (statusFilter !== 'all') {
      result = result.filter((t) => t.status === statusFilter);
    }

    if (debouncedSearch) {
      const lower = debouncedSearch.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(lower) ||
          t.description.toLowerCase().includes(lower)
      );
    }

    return result;
  }, [tasks, statusFilter, debouncedSearch]);

  return {
    tasks,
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
  };
}

