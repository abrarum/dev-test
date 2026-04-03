'use client';

import { useState, useEffect } from 'react';
import { fetchUsers } from '../../utils/api';
import UserCard from '../../components/UserCard';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch users once on mount
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);
  
  if (loading) {
    return <LoadingSpinner message="Loading users..." />;
  }

  if (error) {
    return (
      <div style={{padding: '40px'}}>
        <div style={{backgroundColor: '#fee', border: '1px solid #fcc', padding: '15px', borderRadius: '4px', color: '#c00'}}>
          Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div style={{padding: '20px'}}>
      <div style={{maxWidth: '1200px', margin: '0 auto'}}>
        <h1 style={{color: '#333', fontSize: '32px', marginBottom: '10px'}}>Users Directory</h1>
        <p style={{color: '#666', marginBottom: '30px'}}>Browse all users from our database</p>

        {users.length > 0 ? (
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px'}}>
            {users.map((user) => (
              <UserCard key={user.id} user={user} variant="detailed" />
            ))}
          </div>
        ) : (
          <div style={{textAlign: 'center', padding: '40px', backgroundColor: '#f5f5f5', borderRadius: '8px'}}>
            <p style={{fontSize: '18px', color: '#666'}}>No users found</p>
          </div>
        )}
      </div>
    </div>
  );
}
