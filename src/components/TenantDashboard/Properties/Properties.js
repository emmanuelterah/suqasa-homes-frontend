
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Properties.scss';

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:3000/properties')
      .then(response => {
        setProperties(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching properties data:', error);
        setError('There was an error fetching the properties data!');
        setLoading(false);
      });
  }, []);

  const requestShift = (propertyId) => {
    // Handle the shift request logic here
    console.log(`Shift requested for property ID: ${propertyId}`);
    alert(`Shift requested for property ID: ${propertyId}`);
  };

  if (loading) {
    return <div className="loading-spinner">Loading...</div>;
  }

  if (error) {
    return <div className="error-message">Error: {error}</div>;
  }

  return (
    <div className="properties-list">
      {properties.map(property => (
        <div key={property.id} className="property-card">
          <img src={property.image} alt={property.description} className="property-image" />
          <div className="property-details">
            <h2>{property.description}</h2>
            <p>Location: {property.location}</p>
            <p>Bedrooms: {property.bedrooms}</p>
            <p>Size: {property.size} sq.ft</p>
            <p>Price: ${property.price}</p>
            <p>Status: {property.status}</p>
            <p>Contact: {property.contact}</p>
            <button className="request-shift-btn" onClick={() => requestShift(property.id)}>
              Request Shift
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Properties;
