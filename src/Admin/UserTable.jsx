import React, { useState, useEffect } from 'react';
import './UserTable.css'; 
import UpdateUserForm from './UpdateUser/UpdateUserForm.jsx'; 

const UserTable = ({ users, deleteUser, updateUser }) => {
  const [filteredUsers, setFilteredUsers] = useState(users);
  const [filters, setFilters] = useState({
    firstName: '',
    lastName: '',
    email: '',
    isAdmin: '',
    dob: '', 
    gender: '', 
  });

  const [isUpdating, setIsUpdating] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    applyFilters();
  }, [filters, users]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value,
    });
  };

  const applyFilters = () => {
    const filtered = users.filter(user => {
      return (
        user.firstName.toLowerCase().includes(filters.firstName.toLowerCase()) &&
        user.lastName.toLowerCase().includes(filters.lastName.toLowerCase()) &&
        user.email.toLowerCase().includes(filters.email.toLowerCase()) &&
        (user.dob.toLowerCase().includes(filters.dob.toLowerCase()) || !filters.dob) && 
        (user.gender.toLowerCase() === filters.gender.toLowerCase() || !filters.gender) && 
        user.isAdmin.toString().toLowerCase().includes(filters.isAdmin.toLowerCase())  
      );
    });
    setFilteredUsers(filtered);
  };

  const handleDeleteUser = (userId) => {
    deleteUser(userId);
  };

  const handleUpdateUser = (updatedUser) => {
    updateUser(updatedUser);
    setIsUpdating(false);
    setSelectedUser(null);
  };

  const handleCloseUpdateForm = () => {
    setIsUpdating(false);
    setSelectedUser(null);
  };

  return (
    <div className="users">
      {isUpdating && selectedUser && (
        <UpdateUserForm user={selectedUser} handleUpdateUser={handleUpdateUser} handleClose={handleCloseUpdateForm} />
      )}
      <div className='table-responsive'>
        <table className="users-table">
          <thead>
            <tr>
              <th>
                First Name <br />
                <input
                  type="text"
                  name="firstName"
                  placeholder="Filter by First Name"
                  value={filters.firstName}
                  onChange={handleFilterChange}
                />
              </th>
              <th>
                Last Name <br />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Filter by Last Name"
                  value={filters.lastName}
                  onChange={handleFilterChange}
                />
              </th>
              <th>
                Email <br />
                <input
                  type="text"
                  name="email"
                  placeholder="Filter by Email"
                  value={filters.email}
                  onChange={handleFilterChange}
                />
              </th>
              <th>
                DOB <br />
                <input
                  type="date"
                  name="dob"
                  placeholder="Filter by DOB"
                  value={filters.dob}
                  onChange={handleFilterChange}
                />
              </th>
              <th>
                Gender <br />
                <select
                  name="gender"
                  value={filters.gender}
                  onChange={handleFilterChange}
                >
                  <option value="">All</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </th>
              <th>
                Is Admin <br />
                <input
                  type="text"
                  name="isAdmin"
                  placeholder="Filter by Admin"
                  value={filters.isAdmin}
                  onChange={handleFilterChange}
                />
              </th>
              
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user._id}>
                <td>{user.firstName}</td>
                <td>{user.lastName}</td>
                <td>{user.email}</td>
                <td>{user.dob.split('T')[0]}</td>
                <td>{user.gender}</td>
                <td>{user.isAdmin.toString()}</td>
                <td className="actions">
                  <button onClick={() => handleDeleteUser(user._id)} className="btn btn-danger">Delete</button>
                  <button onClick={() => {
                    setSelectedUser(user);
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

export default UserTable;
