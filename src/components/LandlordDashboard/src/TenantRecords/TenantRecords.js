// src/components/TenantRecords.js
import React, { useEffect, useState } from 'react';
import { fetchTenants } from '../api';
import AddTenantForm from './AddTenantForm';

const TenantRecords = () => {
  const [tenants, setTenants] = useState([]);

  useEffect(() => {
    const getTenants = async () => {
      const response = await fetchTenants();
      setTenants(response.data);
    };
    getTenants();
  }, []);

  return (
    <div className="tenant-records">
      <h2>Tenant Records</h2>
      <AddTenantForm />
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Lease Start</th>
            <th>Lease End</th>
          </tr>
        </thead>
        <tbody>
          {tenants.map((tenant) => (
            <tr key={tenant.id}>
              <td>{tenant.name}</td>
              <td>{tenant.email}</td>
              <td>{tenant.leaseStart}</td>
              <td>{tenant.leaseEnd}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TenantRecords;
