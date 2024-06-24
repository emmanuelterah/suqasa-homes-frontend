
// src/components/LeaseAgreement.js
import React, { useState, useEffect } from 'react';
import { fetchLeaseAgreement } from '../api'; // Replace with actual API function
import './LeaseAgreement.scss'; // Import your SCSS file for styling

const LeaseAgreement = () => {
  const [leaseAgreement, setLeaseAgreement] = useState(null);

  useEffect(() => {
    const getLeaseAgreement = async () => {
      try {
        const response = await fetchLeaseAgreement(); // Replace with your API call to fetch lease agreement
        setLeaseAgreement(response.data); // Assuming response.data contains lease agreement details
      } catch (error) {
        console.error('Error fetching lease agreement:', error);
      }
    };

    getLeaseAgreement();
  }, []);

  return (
    <div className="lease-agreement">
      <h2>Lease Agreement</h2>
      {leaseAgreement ? (
        <div className="lease-details">
          <p><strong>Start Date:</strong> {leaseAgreement.startDate}</p>
          <p><strong>End Date:</strong> {leaseAgreement.endDate}</p>
          <p><strong>Rent Amount:</strong> ${leaseAgreement.rentAmount}</p>
          {/* Add more lease agreement details as needed */}
        </div>
      ) : (
        <p>Loading lease agreement...</p>
      )}
    </div>
  );
};

export default LeaseAgreement;
