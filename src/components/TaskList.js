import React, { useState } from 'react';
import './TaskList.css';

const formatDate = (dateString) => {
  if (!dateString) return 'No due date';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const TaskList = ({ tasks, onUpdateTask, onFilterChange, resetFilters }) => {
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    setFilters({ status: '', priority: '' });
    resetFilters();
  };

  if (tasks.length === 0) return <p>No tasks found. Add one!</p>;

  return (
    <div className="task-list">
      <div className="filters">
        <select name="status" value={filters.status} onChange={handleChange}>
          <option value="">All Statuses</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
        <select name="priority" value={filters.priority} onChange={handleChange}>
          <option value="">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        
      </div>

      {tasks.map((task) => (
        <div
          key={task._id}
          className={`task-item priority-${task.priority} status-${task.status.replace(' ', '-')}`}
        >
          <div className="task-header">
            <h4>{task.title}</h4>
            <span className="task-due-date">{formatDate(task.dueDate)}</span>
          </div>
          <p className="task-description">{task.description || 'No description'}</p>

          <div className="task-controls">
            <select value={task.status} onChange={(e) => onUpdateTask(task._id, { status: e.target.value })}>
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
            <select value={task.priority} onChange={(e) => onUpdateTask(task._id, { priority: e.target.value })}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
