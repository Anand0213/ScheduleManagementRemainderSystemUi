import React, { useState } from 'react';
import './TaskForm.css';
import { useNavigate } from 'react-router-dom';

const TaskForm = ({ handleAddTask }) => {
  const [newTask, setNewTask] = useState({
    description: '',
    category: '',
    task: '',
    scheduled_at: '',
    remainder_at: '',
  });


  const navigate = useNavigate();

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setNewTask({
      ...newTask,
      [name]: value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleAddTask(newTask);
    setNewTask({
      description: '',
      category: '',
      task: '',
      scheduled_at: '',
      remainder_at: '', 
    });
    
    navigate('/table');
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
            value={newTask.description}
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
            value={newTask.category}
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
            value={newTask.task}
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
            value={newTask.scheduled_at}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-row">
          <label htmlFor="remainder_at" className="label">Remainder At:</label> {}
          <input
            type="datetime-local"
            id="remainder_at"
            name="remainder_at"
            value={newTask.remainder_at}
            onChange={handleInputChange}
          />
        </div>
        <div className="form-row">
          <button type="submit">Add Task</button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
