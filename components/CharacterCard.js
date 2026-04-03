import Image from 'next/image';
import { getStatusColor } from '../utils/helpers';

// Reusable character card component
export default function CharacterCard({ character }) {
  const statusColor = getStatusColor(character.status);

  return (
    <div
      style={{
        backgroundColor: 'white',
        border: '1px solid #e0e0e0',
        borderRadius: '10px',
        overflow: 'hidden',
        boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
        transition: 'transform 0.2s, box-shadow 0.2s'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.08)';
      }}
    >
      <Image
        src={character.image}
        alt={character.name}
        width={220}
        height={220}
        style={{width: '100%', height: '220px', objectFit: 'cover'}}
      />
      <div style={{padding: '15px'}}>
        <h3 style={{margin: '0 0 8px 0', fontSize: '18px', color: '#333', lineHeight: '1.2'}}>
          {character.name}
        </h3>
        <div style={{marginBottom: '6px'}}>
          <span style={{
            display: 'inline-block',
            padding: '3px 8px',
            borderRadius: '4px',
            fontSize: '12px',
            fontWeight: 'bold',
            color: 'white',
            backgroundColor: statusColor
          }}>
            {character.status}
          </span>
        </div>
        <div style={{fontSize: '13px', color: '#666', marginBottom: '4px'}}>
          <strong>Species:</strong> {character.species}
        </div>
        {character.type && (
          <div style={{fontSize: '13px', color: '#666', marginBottom: '4px'}}>
            <strong>Type:</strong> {character.type}
          </div>
        )}
        <div style={{fontSize: '13px', color: '#666', marginBottom: '4px'}}>
          <strong>Gender:</strong> {character.gender}
        </div>
        <div style={{fontSize: '13px', color: '#666', marginBottom: '4px'}}>
          <strong>Origin:</strong> {character.origin.name}
        </div>
        <div style={{fontSize: '13px', color: '#666'}}>
          <strong>Location:</strong> {character.location.name}
        </div>
      </div>
    </div>
  );
}
