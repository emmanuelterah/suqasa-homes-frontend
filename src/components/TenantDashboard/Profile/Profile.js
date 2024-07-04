
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import './Profile.scss'; // Import your SCSS file for styling

const Profile = () => {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    leaseStart: '',
    leaseEnd: ''
  });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const getProfileData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5555/profile'); // Replace with your actual API endpoint
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setProfile(data);
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    };

    getProfileData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://127.0.0.1:5555/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profile),
      });
      if (response.ok) {
        setEditing(false);
        alert('Profile updated successfully');
      } else {
        alert('Failed to update profile');
      }
    } catch (error) {
      alert('Error updating profile');
      console.error('Error:', error);
    }
  };

  return (
    <div className="profile">
      <h2><FontAwesomeIcon icon={faUser} className="profile-icon" /> Profile</h2>
      {editing ? (
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={profile.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="leaseStart">Lease Start:</label>
            <input
              type="date"
              id="leaseStart"
              name="leaseStart"
              value={profile.leaseStart}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="leaseEnd">Lease End:</label>
            <input
              type="date"
              id="leaseEnd"
              name="leaseEnd"
              value={profile.leaseEnd}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit">Save</button>
          <button type="button" onClick={() => setEditing(false)}>Cancel</button>
        </form>
      ) : (
        <div className="profile-info">
          <p><strong>Name:</strong> {profile.name}</p>
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Lease Start:</strong> {profile.leaseStart}</p>
          <p><strong>Lease End:</strong> {profile.leaseEnd}</p>
          <button onClick={() => setEditing(true)}>Edit Profile</button>
        </div>
      )}
    </div>
  );
};

export default Profile;
