import React, { useState, useEffect } from 'react'; 
import './UpdateUserForm.css';

const UpdateUserForm = ({ user, handleUpdateUser, handleClose }) => {
  const [updatedUser, setUpdatedUser] = useState(user);


  useEffect(() => {
    setUpdatedUser(user);
  }, [user]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setUpdatedUser({
      ...updatedUser,
      [name]: name === 'dob' ? value.substr(0, 10) : value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleUpdateUser(updatedUser);
  };

  const handleCancel = () => {
    handleClose();
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="form">
        <div className="form-row">
          <label htmlFor="firstName" className="label">First Name:</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={updatedUser.firstName}
            onChange={handleInputChange}
            required
            className="input-field" 
          />
        </div>
        <div className="form-row">
          <label htmlFor="lastName" className="label">Last Name:</label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={updatedUser.lastName}
            onChange={handleInputChange}
            required
            className="input-field" 
          />
        </div>
        <div className="form-row">
          <label htmlFor="email" className="label">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={updatedUser.email}
            onChange={handleInputChange}
            required
            className="input-field" 
          />
        </div>
        <div className="form-row">
          <label htmlFor="dob" className="label">Date of Birth:</label>
          <input
            type="date"
            id="dob"
            name="dob"
            value={updatedUser.dob.substr(0, 10)}
            onChange={handleInputChange}
            required
            className="input-field" 
          />
        </div>
        <div className="form-row">
          <label htmlFor="gender" className="label">Gender:</label>
          <select
            id="gender"
            name="gender"
            value={updatedUser.gender}
            onChange={handleInputChange}
            required
            className="select-field" 
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="form-row">
          <label htmlFor="isAdmin" className="label">Admin:</label>
          <select
            id="isAdmin"
            name="isAdmin"
            value={updatedUser.isAdmin}
            onChange={handleInputChange}
            required
            className="select-field" 
          >
            <option value={true}>True</option>
            <option value={false}>False</option>
          </select>
        </div>
        <div className="form-row">
          <button type="submit" className="submit-button">Update User</button> {}
          <button type="button" onClick={handleCancel} className="cancel-button">Cancel</button> {}
        </div>
      </form>
    </div>
  );
};

export default UpdateUserForm;
