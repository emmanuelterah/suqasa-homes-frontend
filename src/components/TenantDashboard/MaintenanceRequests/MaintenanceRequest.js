
// import React, { useState, useEffect } from 'react';
// import './MaintenanceRequest.scss'; // Import your SCSS file for styling

// const MaintenanceRequests = ({ tenantId }) => {
//   const [requests, setRequests] = useState([]);
//   const [showRequests, setShowRequests] = useState(false);

//   useEffect(() => {
//     const fetchRequests = async () => {
//       try {
//         const response = await fetch(`http://127.0.0.1:5555/maintenance/tenant/${tenantId}`); // Replace with your actual API endpoint
//         if (!response.ok) {
//           throw new Error('Network response was not ok');
//         }
//         const data = await response.json();
//         setRequests(data);
//       } catch (error) {
//         console.error('Error fetching maintenance requests:', error);
//       }
//     };

//     fetchRequests();
//   }, [tenantId]);

//   const toggleRequests = () => {
//     setShowRequests(!showRequests);
//   };

//   return (
//     <div className="maintenance-requests">
//       <button className="requests-button" onClick={toggleRequests}>
//         {showRequests ? 'Hide Requests' : 'Show Requests'}
//       </button>
//       {showRequests && (
//         <div className="requests-list">
//           <h3>Pending Maintenance Requests</h3>
//           {requests.length > 0 ? (
//             <ul>
//               {requests.map((request) => (
//                 <li key={request.id}>
//                   {request.description} - {request.status}
//                 </li>
//               ))}
//             </ul>
//           ) : (
//             <p>No pending maintenance requests</p>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default MaintenanceRequests;


import React, { useState, useEffect } from 'react';
import './MaintenanceRequest.scss'; // Import your SCSS file for styling

const MaintenanceRequests = ({ tenantId }) => {
  const [requests, setRequests] = useState([]);
  const [showRequests, setShowRequests] = useState(false);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await fetch(`http://127.0.0.1:5555/maintenance/tenant/${tenantId}`); // Replace with your actual API endpoint
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setRequests(data);
      } catch (error) {
        console.error('Error fetching maintenance requests:', error);
      }
    };

    fetchRequests();
  }, [tenantId]);

  const toggleRequests = () => {
    setShowRequests(!showRequests);
  };

  return (
    <div className="maintenance-requests">
      <button className="requests-button" onClick={toggleRequests}>
        {showRequests ? 'Hide Requests' : 'Show Requests'}
      </button>
      {showRequests && (
        <div className="requests-list">
          <h3>Pending Maintenance Requests</h3>
          {requests.length > 0 ? (
            <ul>
              {requests.map((request) => (
                <li key={request.id}>
                  {request.description} - {request.status}
                </li>
              ))}
            </ul>
          ) : (
            <p>No pending maintenance requests</p>
          )}
        </div>
      )}
    </div>
  );
};

export default MaintenanceRequests;

