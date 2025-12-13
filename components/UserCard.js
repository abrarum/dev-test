// Duplicate component for user card - variation 1
export default function UserCard({ user }) {
  return (
    <div style={{border: '1px solid #ddd', padding: '15px', borderRadius: '6px', backgroundColor: 'white'}}>
      <h3 style={{marginTop: 0, fontSize: '18px', color: '#333'}}>{user.name}</h3>
      <p style={{margin: '5px 0', fontSize: '14px', color: '#666'}}>{user.email}</p>
      <p style={{margin: '5px 0', fontSize: '14px', color: '#666'}}>{user.company.name}</p>
    </div>
  );
}
