// src/components/AddTenantForm.js
import React, { useState } from 'react';
import { addTenant } from '../api';

const AddTenantForm = () => {
  const [tenant, setTenant] = useState({ name: '', email: '', leaseStart: '', leaseEnd: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTenant({ ...tenant, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addTenant(tenant);
      alert('Tenant added successfully');
      setTenant({ name: '', email: '', leaseStart: '', leaseEnd: '' }); // Reset form
    } catch (error) {
      alert('Error adding tenant');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="name" value={tenant.name} onChange={handleChange} placeholder="Name" required />
      <input type="email" name="email" value={tenant.email} onChange={handleChange} placeholder="Email" required />
      <input type="date" name="leaseStart" value={tenant.leaseStart} onChange={handleChange} required />
      <input type="date" name="leaseEnd" value={tenant.leaseEnd} onChange={handleChange} required />
      <button type="submit">Add Tenant</button>
    </form>
  );
};

export default AddTenantForm;
