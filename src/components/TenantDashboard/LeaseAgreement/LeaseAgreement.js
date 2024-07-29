
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Leaseagreement.scss';

const LeaseAgreement = ({ leaseAgreementId }) => {
  const [leaseAgreement, setLeaseAgreement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:3000/leaseAgreement/${leaseAgreementId}`)
      .then(response => {
        setLeaseAgreement(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError('There was an error fetching the lease agreement data!');
        setLoading(false);
      });
  }, [leaseAgreementId]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!leaseAgreement) {
    return <div>No Lease Agreement found</div>;
  }

  return (
    <div className="lease-agreement">
      <h2>Lease Agreement</h2>
      <p><strong>Tenant Name:</strong> {leaseAgreement.username}</p>
      <p><strong>Role:</strong> {leaseAgreement.role}</p>
      <p><strong>Start Date:</strong> {new Date(leaseAgreement.startdate).toLocaleDateString()}</p>
      <p><strong>End Date:</strong> {new Date(leaseAgreement.enddate).toLocaleDateString()}</p>
      <p><strong>Rent Amount:</strong> ${leaseAgreement.rentamount}</p>
      <p><strong>Property ID:</strong> {leaseAgreement.property_id}</p>
    </div>
  );
};

export default LeaseAgreement;
