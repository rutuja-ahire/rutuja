import React, { useState } from 'react';
import axios from 'axios';

function EmployeeForm() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('/api/employees', { name, role })
      .then(() => {
        setName('');
        setRole('');
        alert("Employee added successfully!");
      })
      .catch(error => console.error("Error adding employee:", error));
  };

  return (
    <div>
      <h2>Add Employee</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        
        <label>Role:</label>
        <input type="text" value={role} onChange={(e) => setRole(e.target.value)} required />
        
        <button type="submit">Add Employee</button>
      </form>
    </div>
  );
}

export default EmployeeForm;
