'use client';

import { useState, useEffect } from 'react';
import styles from '../styles/Home.module.css';
import { fetchStats, fetchUsers, fetchCharacters } from '../utils/api';


export default function Home() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        fetchStats().then(setStats).catch(console.error);
        fetchUsers().then(setUsers).catch(console.error);
        fetchCharacters().then(setCharacters).catch(console.error);
        
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return (
    
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>Dashboard Overview</h1>

      {/* Statistics */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Statistics</h2>

        {loading ? (
          <div className={styles.loading}>Loading stats...</div>
        ) : stats ? (
          <div className={styles.statsGrid}>
            <div className={styles.card}>
              <div className={styles.statLabel}>Total Users</div>
              <div className={styles.statValue}>{stats.totalUsers}</div>
            </div>

            <div className={styles.card}>
              <div className={styles.statLabel}>Total Posts</div>
              <div className={styles.statValue}>{stats.totalPosts}</div>
            </div>

            <div className={styles.card}>
              <div className={styles.statLabel}>Active Users</div>
              <div className={styles.statValue}>{stats.activeUsers}</div>
            </div>

            <div className={styles.card}>
              <div className={styles.statLabel}>Total Characters</div>
              <div className={styles.statValue}>{stats.totalCharacters}</div>
            </div>

            <div className={styles.card}>
              <div className={styles.statLabel}>New Posts Today</div>
              <div className={styles.statValue}>{stats.newPostsToday}</div>
            </div>

            <div className={styles.card}>
              <div className={styles.statLabel}>Popular Character</div>
              <div className={`${styles.statValue} ${styles.statValueSmall}`}>
                {stats.popularCharacter}
              </div>
            </div>
          </div>
        ) : (
          <div>Error loading stats</div>
        )}
      </div>

      {/* Users */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Recent Users</h2>

        {loading ? (
          <p>Loading users...</p>
        ) : error ? (
          <p className={styles.error}>Error: {error}</p>
        ) : users?.length ? (
          <div className={styles.usersGrid}>
            {users.slice(0, 6).map((user) => (
              <div key={user.id} className={styles.card}>
                <h3 className={styles.userName}>{user.name}</h3>
                <p className={styles.textMuted}>{user.email}</p>
                <p className={styles.textMuted}>{user.company.name}</p>
                <a className={styles.link} href={`/users/${user.id}`}>
                  View Details →
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div>No users found</div>
        )}
      </div>

      {/* Characters */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Rick & Morty Characters</h2>

        {loading ? (
          <div>Loading characters...</div>
        ) : characters?.length ? (
          <div className={styles.charactersGrid}>
            {characters.slice(0, 8).map((char) => (
              <div key={char.id} className={styles.characterCard}>
                <img
                  src={char.image}
                  alt={char.name}
                  className={styles.characterImage}
                />
                <h4 className={styles.characterName}>{char.name}</h4>
                <p className={styles.characterMeta}>
                  {char.status} – {char.species}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p>No characters available</p>
        )}
      </div>
    </div>
  );
}
