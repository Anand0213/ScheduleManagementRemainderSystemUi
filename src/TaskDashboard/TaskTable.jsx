import React, { useState, useEffect } from 'react';
import './TaskTable.css';
import UpdateTaskForm from '../UpdateTask/UpdateTaskForm';

const TaskTable = ({ tasks, deleteTask, fetchTasks, updateTask }) => {
  const [filteredTasks, setFilteredTasks] = useState(tasks);
  const [filters, setFilters] = useState({
    category: '',
    task: '',
    description: '',
    scheduledAtFrom: '',
    scheduledAtTo: '',
  });
  const [selectedStatus, setSelectedStatus] = useState('upcoming');
  const [sortBy, setSortBy] = useState('scheduled_at');
  const [sortOrder, setSortOrder] = useState('asc');

  const [isUpdating, setIsUpdating] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  useEffect(() => {
    applyFilters();
  }, [filters, tasks, selectedStatus, sortBy, sortOrder]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value,
    });
  };

  const handleStatusChange = (e) => {
    setSelectedStatus(e.target.value);
  };

  const handleSort = (column, e) => {
    if (e.target.tagName !== 'INPUT') {
      if (sortBy === column) {
        setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
      } else {
        setSortBy(column);
        setSortOrder('asc');
      }
    }
  };
  
  const applyFilters = () => {
    let filtered = tasks.filter(task => {
      return (
        task.category.toLowerCase().includes(filters.category.toLowerCase()) &&
        task.task.toLowerCase().includes(filters.task.toLowerCase()) &&
        task.description.toLowerCase().includes(filters.description.toLowerCase()) &&
        (filters.scheduledAtFrom ? new Date(task.scheduled_at) >= new Date(filters.scheduledAtFrom) : true) &&
        (filters.scheduledAtTo ? new Date(task.scheduled_at) <= new Date(filters.scheduledAtTo) : true)
      );
    });

    if (selectedStatus === 'upcoming') {
      filtered = filtered.filter(task => new Date(task.scheduled_at) > new Date());
    } else if (selectedStatus === 'finished') {
      filtered = filtered.filter(task => new Date(task.scheduled_at) < new Date());
    }

    filtered.sort((a, b) => {
      const aValue = a[sortBy];
      const bValue = b[sortBy];
      if (sortOrder === 'asc') {
        return aValue.localeCompare(bValue);
      } else {
        return bValue.localeCompare(aValue);
      }
    });

    setFilteredTasks(filtered);
  };

  const handleDeleteTask = (taskId) => {
    deleteTask(taskId);
  };

  const handleUpdateTask = (updatedTask) => {
    updateTask(updatedTask);
    setIsUpdating(false);
    setSelectedTask(null);
    fetchTasks();
  };

  const handleCancel = () => {
    setIsUpdating(false);
    setSelectedTask(null);
  };

  return (
    <div className="tasks">
      {isUpdating && selectedTask && (
        <UpdateTaskForm task={selectedTask} handleUpdateTask={handleUpdateTask} handleCancel={handleCancel} />
      )}

      <div className='filter-container'>
        <label htmlFor="statusFilter">Filter by Status:</label>
        <select id="statusFilter" value={selectedStatus} onChange={handleStatusChange}>
          <option value="all">All</option>
          <option value="upcoming">Upcoming</option>
          <option value="finished">Finished</option>
        </select>
      </div>

      <div className='table-responsive'>
        <table className="task-table">
          <thead>
            <tr>
              <th onClick={(e) => handleSort('category', e)}>
                Category {sortBy === 'category' && <span>{sortOrder === 'asc' ? '▲' : '▼'}</span>}
                <br />
                <input
                  type="text"
                  name="category"
                  placeholder="Filter by Category"
                  value={filters.category}
                  onChange={handleFilterChange}
                />
              </th>
              <th onClick={(e) => handleSort('task', e)}>
                Task {sortBy === 'task' && <span>{sortOrder === 'asc' ? '▲' : '▼'}</span>}
                <br />
                <input
                  type="text"
                  name="task"
                  placeholder="Filter by Task"
                  value={filters.task}
                  onChange={handleFilterChange}
                />
              </th>
              <th onClick={(e) => handleSort('description', e)}>
                Description {sortBy === 'description' && <span>{sortOrder === 'asc' ? '▲' : '▼'}</span>}
                <br />
                <input
                  type="text"
                  name="description"
                  placeholder="Filter by Description"
                  value={filters.description}
                  onChange={handleFilterChange}
                />
              </th>
              <th onClick={(e) => handleSort('scheduled_at', e)}>
                Scheduled At {sortBy === 'scheduled_at' && <span>{sortOrder === 'asc' ? '▲' : '▼'}</span>}
                <br />
                <input
                  type="date"
                  name="scheduledAtFrom"
                  value={filters.scheduledAtFrom}
                  onChange={handleFilterChange}
                />
                <input
                  type="date"
                  name="scheduledAtTo"
                  value={filters.scheduledAtTo}
                  onChange={handleFilterChange}
                />
              </th>
              <th > {}
                Remainder At 
              </th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.map(task => (
              <tr key={task._id}>
                <td>{task.category}</td>
                <td>{task.task}</td>
                <td>{task.description}</td>
                <td>{new Date(task.scheduled_at).toLocaleString()}</td>
                <td>{task.remainder_at ? new Date(task.remainder_at).toLocaleString() : '-'}</td> {}
                <td className="actions">
                  <button onClick={() => handleDeleteTask(task._id)} className="btn btn-danger">Delete</button>
                  <button onClick={() => {
                    setSelectedTask(task);
                    setIsUpdating(true);
                  }} className="btn btn-primary">Update</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TaskTable;