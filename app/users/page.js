'use client';

import { useState, useEffect } from 'react';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usersData, setUsersData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Fetch users - first time
  useEffect(() => {
    setLoading(true);
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);
  
  // Fetch users AGAIN - duplicate call!
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setUsersData(data);
        setIsLoading(false);
      });
  }, []);
  
  // Another fetch on every render - very inefficient!
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => console.log('Fetched users count:', data.length));
  });
  
  return (
    <div style={{padding: '20px'}}>
      <div style={{maxWidth: '1200px', margin: '0 auto'}}>
        <h1 style={{color: '#333', fontSize: '32px', marginBottom: '10px'}}>Users Directory</h1>
        <p style={{color: '#666', marginBottom: '30px'}}>Browse all users from our database</p>
        
        {loading ? (
          <div style={{textAlign: 'center', padding: '40px'}}>
            <div style={{fontSize: '18px', color: '#666'}}>Loading users...</div>
          </div>
        ) : error ? (
          <div style={{backgroundColor: '#fee', border: '1px solid #fcc', padding: '15px', borderRadius: '4px', color: '#c00'}}>
            Error: {error}
          </div>
        ) : users.length > 0 ? (
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px'}}>
            {users.map((user) => {
              return (
                <div key={user.id} style={{backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', transition: 'box-shadow 0.2s'}}>
                  <div style={{borderBottom: '1px solid #eee', paddingBottom: '12px', marginBottom: '12px'}}>
                    <h3 style={{margin: '0 0 5px 0', fontSize: '20px', color: '#333'}}>{user.name}</h3>
                    <div style={{fontSize: '14px', color: '#888'}}>@{user.username}</div>
                  </div>
                  
                  <div style={{marginBottom: '8px'}}>
                    <div style={{fontSize: '13px', color: '#666', marginBottom: '4px'}}>
                      <strong>Email:</strong> {user.email}
                    </div>
                    <div style={{fontSize: '13px', color: '#666', marginBottom: '4px'}}>
                      <strong>Phone:</strong> {user.phone}
                    </div>
                    <div style={{fontSize: '13px', color: '#666', marginBottom: '4px'}}>
                      <strong>Website:</strong> {user.website}
                    </div>
                  </div>
                  
                  <div style={{marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #eee'}}>
                    <div style={{fontSize: '13px', color: '#666', marginBottom: '4px'}}>
                      <strong>Company:</strong> {user.company.name}
                    </div>
                    <div style={{fontSize: '12px', color: '#888', fontStyle: 'italic'}}>
                      &ldquo;{user.company.catchPhrase}&rdquo;
                    </div>
                  </div>
                  
                  <div style={{marginTop: '15px'}}>
                    <a 
                      href={`/users/${user.id}`}
                      style={{
                        display: 'inline-block',
                        backgroundColor: '#0070f3',
                        color: 'white',
                        padding: '8px 16px',
                        borderRadius: '4px',
                        textDecoration: 'none',
                        fontSize: '14px',
                        fontWeight: '500'
                      }}
                    >
                      View Details →
                    </a>
                  </div>
                </div>
              );
            })}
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
