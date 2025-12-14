'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { fetchUserById } from '../../../utils/api';
import styles from '../../../styles/Userdetail.module.css';

export default function UserDetailPage() {
  const params = useParams();
  const userId = params.id;
  
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [postsLoading, setPostsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    if (userId) {

      fetchUserById(userId)
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
    }
  }, [userId]);
  
  useEffect(() => {
    if (!userId) return;

    setPostsLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setPostsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setPostsLoading(false);
      });
  }, [userId]);
  

  if (loading) {
    return (
      <div style={{padding: '40px', textAlign: 'center'}}>
        <div  className={styles.loading}>Loading user...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{padding: '40px'}}>
        <div style={{backgroundColor: '#fee', padding: '20px', borderRadius: '8px', border: '1px solid #fcc'}}>
          <h2 style={{color: '#c00', marginTop: 0}}>Error!</h2>
          <p style={{color: '#800'}}>{error}</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <div  className={styles.loading}>User not found</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.innerContainer}>
        <div>
          <a href="/users" className={styles.backLink}>← Back to Users</a>
        </div>

        <div className={styles.userCard}>
          <h1 className={styles.userName}>{user.name}</h1>
          <div className={styles.userUsername}>@{user.username}</div>

          <div className={styles.userGrid}>
            <div>
              <h3 className={styles.sectionTitle}>Contact Information</h3>
              <div className={styles.infoItem}>
                <strong>Email:</strong>
                <div className={styles.infoText}>{user.email}</div>
              </div>
              <div className={styles.infoItem}>
                <strong>Phone:</strong>
                <div className={styles.infoText}>{user.phone}</div>
              </div>
              <div className={styles.infoItem}>
                <strong>Website:</strong>
                <div className={styles.infoText}>{user.website}</div>
              </div>
            </div>

            <div>
              <h3 className={styles.sectionTitle}>Address</h3>
              <div className={styles.infoText}>
                {user.address.street}, {user.address.suite}<br />
                {user.address.city}, {user.address.zipcode}<br />
                Geo: {user.address.geo.lat}, {user.address.geo.lng}
              </div>
            </div>
          </div>

          <div className={styles.companySection}>
            <h3 className={styles.sectionTitle}>Company</h3>
            <div className={styles.companyName}>{user.company.name}</div>
            <div className={styles.companyPhrase}>&ldquo;{user.company.catchPhrase}&rdquo;</div>
            <div className={styles.companyBs}>{user.company.bs}</div>
          </div>
        </div>

        <div>
          <h2 className={styles.postsTitle}>Posts by {user.name}</h2>

          {postsLoading ? (
            <div className={styles.loading}>Loading posts...</div>
          ) : posts.length > 0 ? (
            <div className={styles.postsGrid}>
              {posts.map((post) => (
                <div key={post.id} className={styles.postCard}>
                  <h3 className={styles.postTitle}>{post.title}</h3>
                  <p className={styles.postBody}>{post.body}</p>
                  <div className={styles.postId}>Post ID: {post.id}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.noPosts}>No posts found for this user</div>
          )}
        </div>
      </div>
    </div>
  );
}
