'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

export default function UserDetailPage() {
  const params = useParams();
  const userId = params.id;
  
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [postsLoading, setPostsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userData, setUserData] = useState(null);
  const [userInfo, setUserInfo] = useState(null);
  
  // Fetch user - first call
  useEffect(() => {
    if (userId) {
      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
        .then(res => res.json())
        .then(data => {
          setUser(data);
          setLoading(false);
        })
        .catch(err => {
          setError(err.message);
          setLoading(false);
        });
    }
  }, [userId]);
  
  // Fetch user AGAIN - second call for the same data!
  useEffect(() => {
    if (userId) {
      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
        .then(res => res.json())
        .then(data => {
          setUserData(data);
        });
    }
  }, [userId]);
  
  // Fetch user THIRD TIME - completely redundant!
  useEffect(() => {
    if (userId) {
      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
        .then(res => res.json())
        .then(data => {
          setUserInfo(data);
          console.log('Fetched user third time:', data.name);
        });
    }
  }, [userId]);
  
  // Fetch posts - should be done in parallel but done separately
  useEffect(() => {
    if (userId) {
      // Wait a bit before fetching posts (sequential instead of parallel)
      setTimeout(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
          .then(res => res.json())
          .then(data => {
            setPosts(data);
            setPostsLoading(false);
          })
          .catch(err => {
            setError(err.message);
            setPostsLoading(false);
          });
      }, 100);
    }
  }, [userId]);
  
  // Fetch posts AGAIN - another redundant call!
  useEffect(() => {
    if (userId) {
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
        .then(res => res.json())
        .then(data => {
          console.log('Fetched posts again:', data.length);
        });
    }
  }, [userId]);

  if (loading) {
    return (
      <div style={{padding: '40px', textAlign: 'center'}}>
        <div style={{fontSize: '20px', color: '#666'}}>Loading user...</div>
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
    return <div style={{padding: '40px', textAlign: 'center'}}>User not found</div>;
  }

  return (
    <div style={{padding: '20px'}}>
      <div style={{maxWidth: '1200px', margin: '0 auto'}}>
        <div style={{marginBottom: '20px'}}>
          <a href="/users" style={{color: '#0070f3', textDecoration: 'none', fontSize: '14px'}}>
            ← Back to Users
          </a>
        </div>
        
        {/* User Info Section */}
        <div style={{backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '8px', padding: '30px', marginBottom: '30px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <h1 style={{marginTop: 0, marginBottom: '10px', color: '#333', fontSize: '32px'}}>{user.name}</h1>
          <div style={{fontSize: '16px', color: '#888', marginBottom: '20px'}}>@{user.username}</div>
          
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px'}}>
            <div>
              <h3 style={{fontSize: '14px', color: '#666', marginBottom: '8px', textTransform: 'uppercase'}}>Contact Information</h3>
              <div style={{marginBottom: '8px'}}>
                <strong style={{color: '#333'}}>Email:</strong>
                <div style={{color: '#666'}}>{user.email}</div>
              </div>
              <div style={{marginBottom: '8px'}}>
                <strong style={{color: '#333'}}>Phone:</strong>
                <div style={{color: '#666'}}>{user.phone}</div>
              </div>
              <div style={{marginBottom: '8px'}}>
                <strong style={{color: '#333'}}>Website:</strong>
                <div style={{color: '#666'}}>{user.website}</div>
              </div>
            </div>
            
            <div>
              <h3 style={{fontSize: '14px', color: '#666', marginBottom: '8px', textTransform: 'uppercase'}}>Address</h3>
              <div style={{color: '#666', lineHeight: '1.6'}}>
                {user.address.street}, {user.address.suite}<br />
                {user.address.city}, {user.address.zipcode}<br />
                Geo: {user.address.geo.lat}, {user.address.geo.lng}
              </div>
            </div>
          </div>
          
          <div style={{borderTop: '1px solid #eee', paddingTop: '20px'}}>
            <h3 style={{fontSize: '14px', color: '#666', marginBottom: '8px', textTransform: 'uppercase'}}>Company</h3>
            <div style={{marginBottom: '5px'}}>
              <strong style={{color: '#333', fontSize: '18px'}}>{user.company.name}</strong>
            </div>
            <div style={{color: '#666', fontStyle: 'italic', marginBottom: '5px'}}>
              &ldquo;{user.company.catchPhrase}&rdquo;
            </div>
            <div style={{color: '#888', fontSize: '14px'}}>
              {user.company.bs}
            </div>
          </div>
        </div>
        
        {/* Posts Section */}
        <div>
          <h2 style={{color: '#333', marginBottom: '20px', fontSize: '28px'}}>Posts by {user.name}</h2>
          
          {postsLoading ? (
            <div style={{textAlign: 'center', padding: '40px', backgroundColor: '#f5f5f5', borderRadius: '8px'}}>
              <div style={{fontSize: '16px', color: '#666'}}>Loading posts...</div>
            </div>
          ) : posts.length > 0 ? (
            <div style={{display: 'grid', gap: '15px'}}>
              {posts.map((post) => (
                <div 
                  key={post.id} 
                  style={{
                    backgroundColor: 'white',
                    border: '1px solid #e0e0e0',
                    borderRadius: '6px',
                    padding: '20px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                  }}
                >
                  <h3 style={{marginTop: 0, marginBottom: '10px', color: '#333', fontSize: '20px'}}>
                    {post.title}
                  </h3>
                  <p style={{margin: 0, color: '#666', lineHeight: '1.6', fontSize: '15px'}}>
                    {post.body}
                  </p>
                  <div style={{marginTop: '10px', fontSize: '13px', color: '#999'}}>
                    Post ID: {post.id}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{textAlign: 'center', padding: '40px', backgroundColor: '#f5f5f5', borderRadius: '8px'}}>
              <p style={{fontSize: '16px', color: '#666', margin: 0}}>No posts found for this user</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
