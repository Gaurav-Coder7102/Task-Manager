export default function TaskFilters({
  statusFilter,
  onStatusChange,
  searchTerm,
  onSearchChange
}) {
  return (
    <div className="filters">
      <div className="filters-left">
        <select
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      <div className="filters-right">
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by title or description..."
        />
      </div>
    </div>
  );
}

