// Unified user card component supporting both compact and detailed views
export default function UserCard({ user, variant = 'compact' }) {
  if (variant === 'compact') {
    return (
      <div style={{border: '1px solid #ddd', padding: '15px', borderRadius: '6px', backgroundColor: 'white'}}>
        <h3 style={{marginTop: 0, fontSize: '18px', color: '#333'}}>{user.name}</h3>
        <p style={{margin: '5px 0', fontSize: '14px', color: '#666'}}>{user.email}</p>
        <p style={{margin: '5px 0', fontSize: '14px', color: '#666'}}>{user.company.name}</p>
        <a href={`/users/${user.id}`} style={{color: '#0070f3', textDecoration: 'none', fontSize: '14px'}}>
          View Details →
        </a>
      </div>
    );
  }

  // Detailed variant for users page
  return (
    <div style={{
      backgroundColor: 'white',
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      transition: 'box-shadow 0.2s'
    }}>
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
}
