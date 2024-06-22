// src/components/PropertyManagement.js
import React, { useEffect, useState } from 'react';
import { fetchProperties } from '../api';

const PropertyManagement = () => {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    const getProperties = async () => {
      const response = await fetchProperties();
      setProperties(response.data);
    };
    getProperties();
  }, []);

  return (
    <div className="property-management">
      <h2>Property Management</h2>
      <div className="property-list">
        {properties.map((property) => (
          <div key={property.id} className="property-card">
            <img src={property.photoUrl} alt={property.name} />
            <h3>{property.name}</h3>
            <p>{property.address}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PropertyManagement;
