// Reusable stat card component for displaying metrics
export default function StatCard({ label, value }) {
  return (
    <div style={{
      backgroundColor: 'white',
      padding: '15px',
      borderRadius: '4px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{fontSize: '14px', color: '#666'}}>{label}</div>
      <div style={{
        fontSize: value?.toString().length > 10 ? '20px' : '28px',
        fontWeight: 'bold',
        color: '#333',
        marginTop: '5px'
      }}>
        {value}
      </div>
    </div>
  );
}
