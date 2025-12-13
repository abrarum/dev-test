'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [characters, setCharacters] = useState([]);
  const [loading1, setLoading1] = useState(true);
  const [loading2, setLoading2] = useState(true);
  const [loading3, setLoading3] = useState(true);
  const [error, setError] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  
  // Fetch stats - called multiple times!
  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => setError(err.message))
      .finally(() => setStatsLoading(false));
  }, []);
  
  // Fetch users - first call
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading1(false));
  }, []);
  
  // Fetch users AGAIN - redundant!
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        // Do nothing with this data, just waste the call
        console.log('Fetched users again:', data.length);
      });
  }, []);
  
  // Fetch characters
  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
      .then(res => res.json())
      .then(data => setCharacters(data.results))
      .catch(err => setError(err.message))
      .finally(() => setLoading2(false));
  }, []);
  
  // Fetch characters AGAIN - another redundant call!
  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
      .then(res => res.json())
      .then(data => {
        console.log('Fetched characters again:', data.results.length);
      });
  }, []);
  
  // Fetch stats AGAIN - third time!
  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => {
        console.log('Stats fetched again:', data);
      });
  }, []);

  return (
    <div style={{padding: '20px', maxWidth: '1200px', margin: '0 auto'}}>
      <h1 style={{color: '#333', marginBottom: '20px', fontSize: '32px'}}>Dashboard Overview</h1>
      
      {/* Stats Section - messy conditional rendering */}
      <div style={{backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px', marginBottom: '30px'}}>
        <h2 style={{marginTop: '0', color: '#555'}}>Statistics</h2>
        {statsLoading ? <div style={{padding: '20px', textAlign: 'center'}}>Loading stats...</div> : stats ? <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px'}}>
          <div style={{backgroundColor: 'white', padding: '15px', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
            <div style={{fontSize: '14px', color: '#666'}}>Total Users</div>
            <div style={{fontSize: '28px', fontWeight: 'bold', color: '#333', marginTop: '5px'}}>{stats.totalUsers}</div>
          </div>
          <div style={{backgroundColor: 'white', padding: '15px', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
            <div style={{fontSize: '14px', color: '#666'}}>Total Posts</div>
            <div style={{fontSize: '28px', fontWeight: 'bold', color: '#333', marginTop: '5px'}}>{stats.totalPosts}</div>
          </div>
          <div style={{backgroundColor: 'white', padding: '15px', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
            <div style={{fontSize: '14px', color: '#666'}}>Active Users</div>
            <div style={{fontSize: '28px', fontWeight: 'bold', color: '#333', marginTop: '5px'}}>{stats.activeUsers}</div>
          </div>
          <div style={{backgroundColor: 'white', padding: '15px', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
            <div style={{fontSize: '14px', color: '#666'}}>Total Characters</div>
            <div style={{fontSize: '28px', fontWeight: 'bold', color: '#333', marginTop: '5px'}}>{stats.totalCharacters}</div>
          </div>
          <div style={{backgroundColor: 'white', padding: '15px', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
            <div style={{fontSize: '14px', color: '#666'}}>New Posts Today</div>
            <div style={{fontSize: '28px', fontWeight: 'bold', color: '#333', marginTop: '5px'}}>{stats.newPostsToday}</div>
          </div>
          <div style={{backgroundColor: 'white', padding: '15px', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
            <div style={{fontSize: '14px', color: '#666'}}>Popular Character</div>
            <div style={{fontSize: '20px', fontWeight: 'bold', color: '#333', marginTop: '5px'}}>{stats.popularCharacter}</div>
          </div>
        </div> : <div>Error loading stats</div>}
      </div>
      
      {/* Users Section */}
      <div style={{marginBottom: '30px'}}>
        <h2 style={{color: '#333', marginBottom: '15px'}}>Recent Users</h2>
        {loading1 ? <p>Loading users...</p> : error ? <p style={{color: 'red'}}>Error: {error}</p> : users && users.length > 0 ? <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px'}}>{users.slice(0, 6).map((user) => <div key={user.id} style={{border: '1px solid #ddd', padding: '15px', borderRadius: '6px', backgroundColor: 'white'}}>
          <h3 style={{marginTop: 0, fontSize: '18px', color: '#333'}}>{user.name}</h3>
          <p style={{margin: '5px 0', fontSize: '14px', color: '#666'}}>{user.email}</p>
          <p style={{margin: '5px 0', fontSize: '14px', color: '#666'}}>{user.company.name}</p>
          <a href={`/users/${user.id}`} style={{color: '#0070f3', textDecoration: 'none', fontSize: '14px'}}>View Details →</a>
        </div>)}</div> : <div>No users found</div>}
      </div>
      
      {/* Characters Section */}
      <div>
        <h2 style={{color: '#333', marginBottom: '15px'}}>Rick & Morty Characters</h2>
        {loading2 ? <div>Loading characters...</div> : characters.length > 0 ? <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px'}}>{characters.slice(0, 8).map(char => <div key={char.id} style={{border: '1px solid #e0e0e0', borderRadius: '8px', padding: '10px', textAlign: 'center', backgroundColor: '#fff'}}>
          <img src={char.image} alt={char.name} style={{width: '100%', borderRadius: '6px', marginBottom: '10px'}} />
          <h4 style={{margin: '5px 0', fontSize: '16px'}}>{char.name}</h4>
          <p style={{margin: '3px 0', fontSize: '12px', color: '#666'}}>{char.status} - {char.species}</p>
        </div>)}</div> : <p>No characters available</p>}
      </div>
    </div>
  );
}
