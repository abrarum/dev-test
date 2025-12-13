'use client';

import { useState, useEffect } from 'react';

export default function CharactersPage() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [charactersData, setCharactersData] = useState([]);
  
  // Fetch all characters on mount
  useEffect(() => {
    fetchCharacters();
  }, []);
  
  // Re-fetch when filter changes - INEFFICIENT! Should filter client-side
  useEffect(() => {
    if (filter === 'all') {
      fetchCharacters();
    } else {
      // Fetch from API with filter - inefficient!
      setLoading(true);
      fetch(`https://rickandmortyapi.com/api/character/?status=${filter}`)
        .then(res => res.json())
        .then(data => {
          setCharacters(data.results || []);
          setLoading(false);
        })
        .catch(err => {
          setError(err.message);
          setLoading(false);
        });
    }
  }, [filter]);
  
  // Redundant fetch on every render!
  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
      .then(res => res.json())
      .then(data => {
        setCharactersData(data.results);
      });
  });
  
  function fetchCharacters() {
    setLoading(true);
    setError(null);
    fetch('https://rickandmortyapi.com/api/character')
      .then(res => res.json())
      .then(data => {
        setCharacters(data.results || []);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }
  
  // Messy filter handler - could be much simpler
  const handleFilterChange = (newFilter) => {
    if (newFilter === 'alive') {
      setFilter('alive');
    } else if (newFilter === 'dead') {
      setFilter('dead');
    } else if (newFilter === 'unknown') {
      setFilter('unknown');
    } else {
      setFilter('all');
    }
  };

  return (
    <div style={{padding: '20px'}}>
      <div style={{maxWidth: '1400px', margin: '0 auto'}}>
        <h1 style={{color: '#333', fontSize: '32px', marginBottom: '10px'}}>Rick & Morty Characters</h1>
        <p style={{color: '#666', marginBottom: '30px', fontSize: '16px'}}>
          Explore characters from the Rick and Morty universe
        </p>
        
        {/* Filter Buttons - messy inline styles */}
        <div style={{marginBottom: '25px', display: 'flex', gap: '10px', flexWrap: 'wrap'}}>
          <button 
            onClick={() => handleFilterChange('all')}
            style={{
              padding: '10px 20px',
              fontSize: '14px',
              borderRadius: '6px',
              border: filter === 'all' ? '2px solid #0070f3' : '1px solid #ccc',
              backgroundColor: filter === 'all' ? '#0070f3' : 'white',
              color: filter === 'all' ? 'white' : '#333',
              cursor: 'pointer',
              fontWeight: filter === 'all' ? 'bold' : 'normal'
            }}
          >
            All Characters
          </button>
          <button 
            onClick={() => handleFilterChange('alive')}
            style={{
              padding: '10px 20px',
              fontSize: '14px',
              borderRadius: '6px',
              border: filter === 'alive' ? '2px solid #00b300' : '1px solid #ccc',
              backgroundColor: filter === 'alive' ? '#00b300' : 'white',
              color: filter === 'alive' ? 'white' : '#333',
              cursor: 'pointer',
              fontWeight: filter === 'alive' ? 'bold' : 'normal'
            }}
          >
            Alive
          </button>
          <button 
            onClick={() => handleFilterChange('dead')}
            style={{
              padding: '10px 20px',
              fontSize: '14px',
              borderRadius: '6px',
              border: filter === 'dead' ? '2px solid #cc0000' : '1px solid #ccc',
              backgroundColor: filter === 'dead' ? '#cc0000' : 'white',
              color: filter === 'dead' ? 'white' : '#333',
              cursor: 'pointer',
              fontWeight: filter === 'dead' ? 'bold' : 'normal'
            }}
          >
            Dead
          </button>
          <button 
            onClick={() => handleFilterChange('unknown')}
            style={{
              padding: '10px 20px',
              fontSize: '14px',
              borderRadius: '6px',
              border: filter === 'unknown' ? '2px solid #999' : '1px solid #ccc',
              backgroundColor: filter === 'unknown' ? '#999' : 'white',
              color: filter === 'unknown' ? 'white' : '#333',
              cursor: 'pointer',
              fontWeight: filter === 'unknown' ? 'bold' : 'normal'
            }}
          >
            Unknown
          </button>
        </div>
        
        {/* Loading and Error States - messy conditionals */}
        {loading ? (
          <div style={{textAlign: 'center', padding: '60px', backgroundColor: '#f9f9f9', borderRadius: '8px'}}>
            <div style={{fontSize: '20px', color: '#666'}}>Loading characters...</div>
          </div>
        ) : error ? (
          <div style={{backgroundColor: '#ffeeee', border: '1px solid #ffcccc', padding: '20px', borderRadius: '6px'}}>
            <h3 style={{color: '#cc0000', marginTop: 0}}>Error Loading Characters</h3>
            <p style={{color: '#990000', margin: 0}}>{error}</p>
          </div>
        ) : characters && characters.length > 0 ? (
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px'}}>
            {characters.map((character) => {
              // Messy status color logic - could be in a helper function
              let statusColor;
              if (character.status === 'Alive') {
                statusColor = '#00b300';
              } else if (character.status === 'Dead') {
                statusColor = '#cc0000';
              } else {
                statusColor = '#999';
              }
              
              return (
                <div 
                  key={character.id}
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
                  <img 
                    src={character.image} 
                    alt={character.name}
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
                    {character.type ? (
                      <div style={{fontSize: '13px', color: '#666', marginBottom: '4px'}}>
                        <strong>Type:</strong> {character.type}
                      </div>
                    ) : null}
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
            })}
          </div>
        ) : (
          <div style={{textAlign: 'center', padding: '60px', backgroundColor: '#f9f9f9', borderRadius: '8px'}}>
            <p style={{fontSize: '18px', color: '#666', margin: 0}}>No characters found</p>
          </div>
        )}
      </div>
    </div>
  );
}
