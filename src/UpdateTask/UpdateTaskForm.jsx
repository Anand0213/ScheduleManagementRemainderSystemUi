import React, { useState } from 'react';
import './UpdateTaskForm.css';

const UpdateTaskForm = ({ task, handleUpdateTask, handleCancel }) => {
  const [updatedTask, setUpdatedTask] = useState(task);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    let updatedValue = value;
    if (name === 'scheduled_at') {
      // Convert input local time to UTC
      const date = new Date(value);
      updatedValue = date.toISOString();
    }
    setUpdatedTask({
      ...updatedTask,
      [name]: updatedValue
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleUpdateTask(updatedTask);
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="form">
        <div className="form-row">
          <label htmlFor="description" className="label">Description:</label>
          <input
            type="text"
            id="description"
            name="description"
            value={updatedTask.description}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-row">
          <label htmlFor="category" className="label">Category:</label>
          <input
            type="text"
            id="category"
            name="category"
            value={updatedTask.category}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-row">
          <label htmlFor="task" className="label">Task:</label>
          <input
            type="text"
            id="task"
            name="task"
            value={updatedTask.task}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-row">
          <label htmlFor="scheduled_at" className="label">Scheduled At:</label>
          <input
            type="datetime-local"
            id="scheduled_at"
            name="scheduled_at"
            value={updatedTask.scheduled_at ? new Date(new Date(updatedTask.scheduled_at).getTime() - (5 * 60 * 60 * 1000)).toISOString().substr(0, 16) : ''}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-row">
          <label htmlFor="remainder_at" className="label">Remainder At:</label>
          <input
            type="datetime-local"
            id="remainder_at"
            name="remainder_at"
            value={updatedTask.remainder_at ? new Date(new Date(updatedTask.remainder_at).getTime() - (5 * 60 * 60 * 1000)).toISOString().substr(0, 16) : ''}
            onChange={handleInputChange}
          />
        </div>
        <div className="form-row">
          <button type="submit" className="update-button">Update Task</button>
          <button type="button" onClick={handleCancel} className="cancel-button">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default UpdateTaskForm;
