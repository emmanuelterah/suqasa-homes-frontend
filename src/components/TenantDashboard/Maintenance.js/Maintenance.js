
// src/components/Maintenance.js
import React, { useEffect, useState } from 'react';
import { fetchMaintenanceRequests, createMaintenanceRequest } from '../api'; // Assuming these API functions are available
import './Maintenance.scss'; // Import your SCSS file for styling

const Maintenance = () => {
  const [requests, setRequests] = useState([]);
  const [form, setForm] = useState({
    tenant: '',
    description: '',
    status: 'Pending',
    date: new Date().toISOString().split('T')[0] // Default to today's date
  });

  useEffect(() => {
    const getRequests = async () => {
      const response = await fetchMaintenanceRequests();
      setRequests(response.data);
    };
    getRequests();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await createMaintenanceRequest(form);
    if (response.status === 201) {
      setRequests([...requests, response.data]);
      setForm({
        tenant: '',
        description: '',
        status: 'Pending',
        date: new Date().toISOString().split('T')[0]
      });
    }
  };

  return (
    <div className="maintenance">
      <h2><i className="fas fa-tools"></i> Request Maintenance</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="tenant">Tenant Name:</label>
          <input
            type="text"
            id="tenant"
            name="tenant"
            value={form.tenant}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          ></textarea>
        </div>
        <button type="submit">Submit Request</button>
      </form>

      <h2>Maintenance Requests</h2>
      <table>
        <thead>
          <tr>
            <th>Tenant</th>
            <th>Description</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((request) => (
            <tr key={request.id}>
              <td>{request.tenant}</td>
              <td>{request.description}</td>
              <td>{request.status}</td>
              <td>{request.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Maintenance;
