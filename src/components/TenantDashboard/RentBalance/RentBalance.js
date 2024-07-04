
import React, { useState } from 'react';
import './RentBalance.scss'; 

const RentBalance = ({ tenantId }) => {
  const [rentBalance, setRentBalance] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCalculateBalance = async () => {
    setLoading(true);
    try {
      const response = await fetch(`http://127.0.0.1:5555/rentbalance/${tenantId}`); 
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      setRentBalance(data); 
    } catch (error) {
      console.error('Error fetching rent balance:', error);
    }
    setLoading(false);
  };

  return (
    <div className="rent-balance">
      <button className="balance-button" onClick={handleCalculateBalance} disabled={loading}>
        {loading ? 'Calculating...' : 'Calculate Rent Balance'}
      </button>
      {rentBalance !== null && (
        <div className="balance-details">
          <h3>Rent Balance Details</h3>
          <p><strong>Current Month:</strong> {rentBalance.currentMonth}</p>
          <p><strong>Previous Month:</strong> {rentBalance.previousMonth}</p>
          <p><strong>Outstanding Balance:</strong> ${rentBalance.outstandingBalance}</p>
        </div>
      )}
    </div>
  );
};

export default RentBalance;
