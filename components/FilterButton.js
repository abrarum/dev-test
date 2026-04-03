// Reusable filter button component
export default function FilterButton({ label, value, currentFilter, onClick, color = '#0070f3' }) {
  const isActive = currentFilter === value;

  return (
    <button
      onClick={() => onClick(value)}
      style={{
        padding: '10px 20px',
        fontSize: '14px',
        borderRadius: '6px',
        border: isActive ? `2px solid ${color}` : '1px solid #ccc',
        backgroundColor: isActive ? color : 'white',
        color: isActive ? 'white' : '#333',
        cursor: 'pointer',
        fontWeight: isActive ? 'bold' : 'normal'
      }}
    >
      {label}
    </button>
  );
}
