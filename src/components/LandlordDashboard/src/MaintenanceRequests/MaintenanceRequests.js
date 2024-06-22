// src/components/MaintenanceRequests.js
import React, { useEffect, useState } from 'react';
import { fetchMaintenanceRequests } from '../api';

const MaintenanceRequests = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const getRequests = async () => {
      const response = await fetchMaintenanceRequests();
      setRequests(response.data);
    };
    getRequests();
  }, []);

  return (
    <div className="maintenance-requests">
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

export default MaintenanceRequests;
