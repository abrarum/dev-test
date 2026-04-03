export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div style={{textAlign: 'center', padding: '40px'}}>
      <div style={{fontSize: '18px', color: '#666'}}>{message}</div>
    </div>
  );
}
