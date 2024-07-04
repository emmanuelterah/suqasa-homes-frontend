
import React, { useState, useEffect } from 'react';

const LeaseAgreement = () => {
  const [leaseAgreement, setLeaseAgreement] = useState(null);

  useEffect(() => {
    const getLeaseAgreement = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5555/leaseagreements'); // Replace with your actual API endpoint
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setLeaseAgreement(data); // Assuming response contains lease agreement details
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
          <p><strong>Start Date:</strong> {leaseAgreement.startdate}</p>
          <p><strong>End Date:</strong> {leaseAgreement.enddate}</p>
          <p><strong>Rent Amount:</strong> ${leaseAgreement.rentamount}</p>
          <p><strong>Tenant Username:</strong> {leaseAgreement.username}</p>
          <p><strong>Tenant Role:</strong> {leaseAgreement.role}</p>
        </div>
      ) : (
        <p>Loading lease agreement...</p>
      )}
    </div>
  );
};

export default LeaseAgreement;
