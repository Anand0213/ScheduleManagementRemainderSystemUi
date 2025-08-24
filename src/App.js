import React, { useState, useEffect, createContext } from 'react';
import './App.css';
import TaskForm from './AddTask/TaskForm';
import TaskTable from './TaskDashboard/TaskTable';
import UserLogin from './UserLogin/UserLogin';
import UserRegister from './UserRegister/UserRegister';
import UserTable from './Admin/UserTable';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';

const UserContext = createContext();

function App() {
  const [loggedIn, setLoggedIn] = useState(localStorage.getItem('loggedIn') === 'true');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user'))); 
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    if (loggedIn && user) {
      fetchTasks();
      fetchUsers();
    }
  }, [loggedIn, user]);

  const fetchTasks = () => {
    if (!user) return;

    fetch(`http://localhost:8000/api/taskmanagementapp/task/GetTasks/${user._id}`)
      .then(response => response.json())
      .then(data => {
        setTasks(data);
      })
      .catch(error => {
        console.log('Error fetching tasks:', error);
      });
  };

  const fetchUsers = () => {
    fetch('http://localhost:8000/api/taskmanagementapp/user/GetUsers')
      .then(response => response.json())
      .then(data => {
        setUsers(data);
        console.log(data);
      })
      .catch(error => {
        console.log('Error fetching users:', error);
      });
  };

  const handleAddTask = (newTask) => {
    fetch(`http://localhost:8000/api/taskmanagementapp/task/AddTask/${user._id}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newTask),
    })
      .then(response => {
        if (response.ok) {
          fetchTasks();
        } else {
          console.log('Failed to add task');
        }
      })
      .catch(error => {
        console.log('Error adding task:', error);
      });
  };

  const updateTask = (updatedTask) => {
    fetch(`http://localhost:8000/api/taskmanagementapp/task/UpdateTask/${updatedTask._id}/${user._id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedTask),
    })
      .then(response => {
        if (response.ok) {
          fetchTasks();
        } else {
          throw new Error('Failed to update task');
        }
      })
      .catch(error => {
        console.log('Error updating task:', error);
      });
  };

  const deleteTask = (taskId) => {
    fetch(`http://localhost:8000/api/taskmanagementapp/task/DeleteTask/${taskId}/${user._id}`, {
      method: 'DELETE'
    })
      .then(response => {
        if (response.ok) {
          fetchTasks();
        } else {
          throw new Error('Failed to delete task');
        }
      })
      .catch(error => {
        console.log('Error deleting task:', error);
      });
  };

  const handleLogin = (loggedInUser) => {
    setLoggedIn(true);
    setUser(loggedInUser);
    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('user', JSON.stringify(loggedInUser));
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setUser(null);
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('user');
  };

  const handleAddUser = (newUser) => {
    fetch('http://localhost:8000/api/taskmanagementapp/user/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newUser),
    })
      .then(response => response.json())
      .then(data => {
        console.log('User added successfully:', data);
        fetchUsers(); 
      })
      .catch(error => {
        console.log('Error adding user:', error);
      });
  };

  const updateUser = (updatedUser) => {
    fetch(`http://localhost:8000/api/taskmanagementapp/user/UpdateUser/${updatedUser._id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedUser),
    })
      .then(response => {
        if (response.ok) {
          console.log('User updated successfully');
          fetchUsers(); 
        } else {
          throw new Error('Failed to update user');
        }
      })
      .catch(error => {
        console.log('Error updating user:', error);
      });
  };


  const deleteUser = (userId) => {
    fetch(`http://localhost:8000/api/taskmanagementapp/user/DeleteUser/${userId}`, {
      method: 'DELETE',
    })
    .then(response => {
      if (response.ok) {
        console.log('User deleted successfully');
        fetchUsers();
      } else {
        throw new Error('Failed to delete user');
      }
    })
    .catch(error => {
      console.log('Error deleting user:', error);
    });
  };
  

  return (
    <Router>
      <UserContext.Provider value={{ user, setUser }}>
        <div className="App">
          <header className="App-header">
            <div className="container">
              <h1 className="header-title">Task Management</h1>
              {loggedIn && (
                <div className="profile-menu">
                  <div className="nav-links">
                    <Link to="/form">Add Task</Link>
                    <Link to="/table">View Tasks</Link>
                    {user.isAdmin && <Link to="/users">View Users</Link>}
                  </div>
                  <div className="profile-icon" onClick={() => setShowMenu(!showMenu)}>
                    <FontAwesomeIcon icon={faUser} />
                  </div>
                  {showMenu && (
                    <div className="dropdown-menu">
                      <p>{user.email}</p>
                      <button onClick={handleLogout}>Logout</button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </header>
          {!loggedIn ? (
            <Routes>
              <Route path="/" element={<UserLogin handleLogin={handleLogin} />} />
              <Route path="/register" element={<UserRegister />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          ) : (
            <Routes>
              <Route path="/form" element={<TaskForm handleAddTask={handleAddTask} fetchTasks={fetchTasks} user={user} />} />
              <Route path="/table" element={<TaskTable tasks={tasks} deleteTask={deleteTask} updateTask={updateTask} fetchTasks={fetchTasks} />} />
              <Route path="/users" element={user.isAdmin ? <UserTable users={users} handleAddUser={handleAddUser} deleteUser={deleteUser} updateUser={updateUser} /> : <Navigate to="/table" replace />} />
              <Route path="*" element={<Navigate to="/table" replace />} />
            </Routes>
          )}
        </div>
      </UserContext.Provider>
    </Router>
  );
}

export default App;
