'use client';

import { useState, useEffect } from 'react';
import { fetchUsers } from '../../utils/api';
import UserCard from '../../components/UserCard';
import styles from '../../styles/Users.module.css';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    setLoading(true);

    async function fetchData() {
      try {
        fetchUsers().then(setUsers).catch(console.error);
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
      <div className={styles.innerContainer}>
        <h1 className={styles.pageTitle}>Users Directory</h1>
        <p className={styles.pageDescription}>Browse all users from our database</p>

        {loading ? (
          <div className={styles.loading}>Loading users...</div>
        ) : error ? (
          <div className={styles.error}>Error: {error}</div>
        ) : users.length > 0 ? (
          <div className={styles.usersGrid}>
            {users.map((user) => (
              <UserCard key={user.id} user={user} styles={styles} />
            ))}
          </div>
        ) : (
          <div className={styles.noUsers}>No users found</div>
        )}
      </div>
    </div>
  );
}
