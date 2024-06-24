
// src/components/LeaseExpiryDate.js
import React, { useState, useEffect } from 'react';
import './LeaseExpiryDate.scss'; // Import your SCSS file for styling
import { fetchLeaseDetails } from '../api'; // Replace with actual API function

const LeaseExpiryDate = ({ tenantId }) => {
  const [expiryDate, setExpiryDate] = useState(null);
  const [showExpiryDate, setShowExpiryDate] = useState(false);

  useEffect(() => {
    const fetchLeaseDetailsData = async () => {
      try {
        const response = await fetchLeaseDetails(tenantId); // Assuming fetchLeaseDetails fetches lease details
        setExpiryDate(response.data.expiryDate); // Assuming response.data contains expiry date
      } catch (error) {
        console.error('Error fetching lease details:', error);
      }
    };

    fetchLeaseDetailsData();
  }, [tenantId]);

  const toggleExpiryDate = () => {
    setShowExpiryDate(!showExpiryDate);
  };

  return (
    <div className="lease-expiry-date">
      <button className="expiry-date-button" onClick={toggleExpiryDate}>
        {showExpiryDate ? 'Hide Expiry Date' : 'Show Expiry Date'}
      </button>
      {showExpiryDate && (
        <div className="expiry-date-info">
          <h3>Lease Expiry Date</h3>
          {expiryDate ? (
            <p><strong>Expiry Date:</strong> {expiryDate}</p>
          ) : (
            <p>No lease expiry date available</p>
          )}
        </div>
      )}
    </div>
  );
};

export default LeaseExpiryDate;
