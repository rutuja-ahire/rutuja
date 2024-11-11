import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>ANH CRM</h2>
      <ul>
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/customers">Customers</Link></li>
        <li><Link to="/customers/add">Add Customer</Link></li>
        <li><Link to="/employees">Employees</Link></li>
        <li><Link to="/employees/add">Add Employee</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;
