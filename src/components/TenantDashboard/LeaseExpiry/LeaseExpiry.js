
import React, { useState, useEffect } from 'react';
import './LeaseExpiryDate.scss'; // Import your SCSS file for styling

const LeaseExpiryDate = ({ tenantId }) => {
  const [expiryDate, setExpiryDate] = useState(null);
  const [showExpiryDate, setShowExpiryDate] = useState(false);

  useEffect(() => {
    const fetchLeaseDetailsData = async () => {
      try {
        const response = await fetch(`http://127.0.0.1:5555/leaseagreements/${tenantId}`); 
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setExpiryDate(data.expiryDate); 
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
