'use client';

import { useState, useEffect } from 'react';
import { fetchUsers, fetchCharacters, fetchStats } from '../utils/api';
import UserCard from '../components/UserCard';
import CharacterCard from '../components/CharacterCard';
import StatCard from '../components/StatCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Home() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Consolidated data fetching - all API calls in parallel for optimal performance
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, usersData, charactersData] = await Promise.all([
          fetchStats(),
          fetchUsers(),
          fetchCharacters()
        ]);

        setStats(statsData);
        setUsers(usersData);
        setCharacters(charactersData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <LoadingSpinner message="Loading dashboard..." />;
  }

  if (error) {
    return (
      <div style={{padding: '40px', textAlign: 'center'}}>
        <div style={{color: 'red', fontSize: '18px'}}>Error: {error}</div>
      </div>
    );
  }

  return (
    <div style={{padding: '20px', maxWidth: '1200px', margin: '0 auto'}}>
      <h1 style={{color: '#333', marginBottom: '20px', fontSize: '32px'}}>Dashboard Overview</h1>

      {/* Statistics Section */}
      <div style={{backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px', marginBottom: '30px'}}>
        <h2 style={{marginTop: '0', color: '#555'}}>Statistics</h2>
        {stats && (
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px'}}>
            <StatCard label="Total Users" value={stats.totalUsers} />
            <StatCard label="Total Posts" value={stats.totalPosts} />
            <StatCard label="Active Users" value={stats.activeUsers} />
            <StatCard label="Total Characters" value={stats.totalCharacters} />
            <StatCard label="New Posts Today" value={stats.newPostsToday} />
            <StatCard label="Popular Character" value={stats.popularCharacter} />
          </div>
        )}
      </div>

      {/* Recent Users Section */}
      <div style={{marginBottom: '30px'}}>
        <h2 style={{color: '#333', marginBottom: '15px'}}>Recent Users</h2>
        {users.length > 0 ? (
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px'}}>
            {users.slice(0, 6).map((user) => (
              <UserCard key={user.id} user={user} variant="compact" />
            ))}
          </div>
        ) : (
          <div>No users found</div>
        )}
      </div>

      {/* Characters Section */}
      <div>
        <h2 style={{color: '#333', marginBottom: '15px'}}>Rick & Morty Characters</h2>
        {characters.length > 0 ? (
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '15px'}}>
            {characters.slice(0, 8).map(char => (
              <CharacterCard key={char.id} character={char} />
            ))}
          </div>
        ) : (
          <p>No characters available</p>
        )}
      </div>
    </div>
  );
}
