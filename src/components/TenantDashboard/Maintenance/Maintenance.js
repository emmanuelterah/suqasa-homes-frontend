
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import './Maintenance.scss'; // Ensure to create and import your stylesheet

// const Maintenance = () => {
//   const [requests, setRequests] = useState([]);
//   const [description, setDescription] = useState('');
//   const [propertyId, setPropertyId] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     fetchMaintenanceRequests();
//   }, []);

//   const fetchMaintenanceRequests = () => {
//     axios.get('http://localhost:3000/maintenance')
//       .then(response => {
//         setRequests(response.data);
//         setLoading(false);
//       })
//       .catch(error => {
//         console.error('Error fetching maintenance requests:', error);
//         setError('There was an error fetching the maintenance requests!');
//         setLoading(false);
//       });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const requestData = {
//       property_id: propertyId,
//       description: description,
//       request_date: new Date(),
//       status: 'Pending',
//       staff_id: 1 // Replace with the actual staff ID handling logic
//     };

//     axios.post('http://localhost:3000/maintenance', requestData)
//       .then(response => {
//         console.log('Maintenance request submitted:', response);
//         fetchMaintenanceRequests(); // Refresh the maintenance requests
//         setDescription('');
//         setPropertyId('');
//       })
//       .catch(error => {
//         console.error('Error submitting maintenance request:', error);
//         setError('There was an error submitting the maintenance request!');
//       });
//   };

//   if (loading) {
//     return <div className="loading-spinner">Loading...</div>;
//   }

//   if (error) {
//     return <div className="error-message">Error: {error}</div>;
//   }

//   return (
//     <div className="maintenance-container">
//       <form className="maintenance-form" onSubmit={handleSubmit}>
//         <h2>Request Maintenance</h2>
//         <label>
//           Property ID:
//           <input
//             type="text"
//             value={propertyId}
//             onChange={(e) => setPropertyId(e.target.value)}
//             required
//           />
//         </label>
//         <label>
//           Description:
//           <textarea
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             required
//           ></textarea>
//         </label>
//         <button type="submit">Submit Request</button>
//       </form>

//       <h2>Maintenance Requests</h2>
//       <table className="maintenance-table">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Property</th>
//             <th>Description</th>
//             <th>Request Date</th>
//             <th>Status</th>
//             <th>Staff</th>
//           </tr>
//         </thead>
//         <tbody>
//           {requests.map(request => (
//             <tr key={request.id}>
//               <td>{request.id}</td>
//               <td>{request.property[0].description}</td>
//               <td>{request.description}</td>
//               <td>{new Date(request.request_date).toLocaleDateString()}</td>
//               <td>{request.status}</td>
//               <td>{request.staff[0].name}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Maintenance;

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Maintenance.scss'; // Ensure to create and import your stylesheet

const Maintenance = () => {
  const [requests, setRequests] = useState([]);
  const [description, setDescription] = useState('');
  const [propertyId, setPropertyId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMaintenanceRequests();
  }, []);

  const fetchMaintenanceRequests = () => {
    axios.get('http://127.0.0.1:5555/maintenance')
      .then(response => {
        setRequests(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching maintenance requests:', error);
        setError('There was an error fetching the maintenance requests!');
        setLoading(false);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const requestData = {
      property_id: propertyId,
      description: description,
      request_date: new Date().toISOString().split('T')[0],
      status: 'Pending',
      staff_id: 1 // Replace with the actual staff ID handling logic
    };

    axios.post('http://127.0.0.1:5555/maintenance', requestData)
      .then(response => {
        console.log('Maintenance request submitted:', response);
        fetchMaintenanceRequests(); // Refresh the maintenance requests
        setDescription('');
        setPropertyId('');
      })
      .catch(error => {
        console.error('Error submitting maintenance request:', error);
        setError('There was an error submitting the maintenance request!');
      });
  };

  if (loading) {
    return <div className="loading-spinner">Loading...</div>;
  }

  if (error) {
    return <div className="error-message">Error: {error}</div>;
  }

  return (
    <div className="maintenance-container">
      <form className="maintenance-form" onSubmit={handleSubmit}>
        <h2>Request Maintenance</h2>
        <label>
          Property ID:
          <input
            type="text"
            value={propertyId}
            onChange={(e) => setPropertyId(e.target.value)}
            required
          />
        </label>
        <label>
          Description:
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
        </label>
        <button type="submit">Submit Request</button>
      </form>

      <h2>Maintenance Requests</h2>
      <table className="maintenance-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Property</th>
            <th>Description</th>
            <th>Request Date</th>
            <th>Status</th>
            <th>Staff</th>
          </tr>
        </thead>
        <tbody>
          {requests.map(request => (
            <tr key={request.id}>
              <td>{request.id}</td>
              <td>{request.property[0].description}</td>
              <td>{request.description}</td>
              <td>{new Date(request.request_date).toLocaleDateString()}</td>
              <td>{request.status}</td>
              <td>{request.staff[0].name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Maintenance;
