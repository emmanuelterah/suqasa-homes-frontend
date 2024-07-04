
import React, { useEffect, useState } from 'react';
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
      try {
        const response = await fetch('http://127.0.0.1:5555/maintenance'); // Replace with your actual API endpoint
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setRequests(data);
      } catch (error) {
        console.error('Error fetching maintenance requests:', error);
      }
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
    try {
      const response = await fetch('http://127.0.0.1:5555/maintenance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      setRequests([...requests, data]);
      setForm({
        tenant: '',
        description: '',
        status: 'Pending',
        date: new Date().toISOString().split('T')[0]
      });
    } catch (error) {
      console.error('Error creating maintenance request:', error);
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
