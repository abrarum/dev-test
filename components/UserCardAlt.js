// Duplicate component for user card - variation 2 (almost identical!)
export default function UserCardAlt({ user }) {
  return (
    <div style={{border: '1px solid #e0e0e0', padding: '16px', borderRadius: '8px', backgroundColor: '#fff'}}>
      <h3 style={{marginTop: 0, fontSize: '18px', color: '#444'}}>{user.name}</h3>
      <p style={{margin: '6px 0', fontSize: '14px', color: '#777'}}>{user.email}</p>
      <p style={{margin: '6px 0', fontSize: '14px', color: '#777'}}>{user.company.name}</p>
    </div>
  );
}
