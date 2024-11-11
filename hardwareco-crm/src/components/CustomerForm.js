import React, { useState } from 'react';
import axios from 'axios';

function CustomerForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('/api/customers', { name, email })
      .then(() => {
        setName('');
        setEmail('');
        alert("Customer added successfully!");
      })
      .catch(error => console.error("Error adding customer:", error));
  };

  return (
    <div>
      <h2>Add Customer</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        
        <label>Email:</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        
        <button type="submit">Add Customer</button>
      </form>
    </div>
  );
}

export default CustomerForm;
