
 // src/components/MaintenanceRequests.js
import React, { useState, useEffect } from 'react';
import './MaintenanceRequests.scss'; // Import your SCSS file for styling
import { fetchPendingMaintenanceRequests } from '../api'; // Replace with actual API function

const MaintenanceRequests = ({ tenantId }) => {
  const [requests, setRequests] = useState([]);
  const [showRequests, setShowRequests] = useState(false);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await fetchPendingMaintenanceRequests(tenantId); // Assuming fetchPendingMaintenanceRequests fetches requests
        setRequests(response.data); // Assuming response.data contains list of maintenance requests
      } catch (error) {
        console.error('Error fetching maintenance requests:', error);
      }
    };

    fetchRequests();
  }, [tenantId]);

  const toggleRequests = () => {
    setShowRequests(!showRequests);
  };

  return (
    <div className="maintenance-requests">
      <button className="requests-button" onClick={toggleRequests}>
        {showRequests ? 'Hide Requests' : 'Show Requests'}
      </button>
      {showRequests && (
        <div className="requests-list">
          <h3>Pending Maintenance Requests</h3>
          {requests.length > 0 ? (
            <ul>
              {requests.map(request => (
                <li key={request.id}>
                  {request.description} - {request.status}
                </li>
              ))}
            </ul>
          ) : (
            <p>No pending maintenance requests</p>
          )}
        </div>
      )}
    </div>
  );
};

export default MaintenanceRequests;
