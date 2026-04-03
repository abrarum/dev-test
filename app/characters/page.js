'use client';

import { useState, useEffect, useMemo } from 'react';
import { fetchCharacters } from '../../utils/api';
import CharacterCard from '../../components/CharacterCard';
import FilterButton from '../../components/FilterButton';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function CharactersPage() {
  const [allCharacters, setAllCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  // Fetch all characters once on mount
  useEffect(() => {
    const loadCharacters = async () => {
      try {
        const data = await fetchCharacters();
        setAllCharacters(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadCharacters();
  }, []);

  // Client-side filtering for instant response on small datasets
  const filteredCharacters = useMemo(() => {
    if (filter === 'all') return allCharacters;
    return allCharacters.filter(char => char.status.toLowerCase() === filter);
  }, [allCharacters, filter]);

  if (loading) {
    return <LoadingSpinner message="Loading characters..." />;
  }

  if (error) {
    return (
      <div style={{padding: '40px'}}>
        <div style={{backgroundColor: '#ffeeee', border: '1px solid #ffcccc', padding: '20px', borderRadius: '6px'}}>
          <h3 style={{color: '#cc0000', marginTop: 0}}>Error Loading Characters</h3>
          <p style={{color: '#990000', margin: 0}}>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{padding: '20px'}}>
      <div style={{maxWidth: '1400px', margin: '0 auto'}}>
        <h1 style={{color: '#333', fontSize: '32px', marginBottom: '10px'}}>Rick & Morty Characters</h1>
        <p style={{color: '#666', marginBottom: '30px', fontSize: '16px'}}>
          Explore characters from the Rick and Morty universe
        </p>

        {/* Filter Buttons */}
        <div style={{marginBottom: '25px', display: 'flex', gap: '10px', flexWrap: 'wrap'}}>
          <FilterButton
            label="All Characters"
            value="all"
            currentFilter={filter}
            onClick={setFilter}
          />
          <FilterButton
            label="Alive"
            value="alive"
            currentFilter={filter}
            onClick={setFilter}
            color="#00b300"
          />
          <FilterButton
            label="Dead"
            value="dead"
            currentFilter={filter}
            onClick={setFilter}
            color="#cc0000"
          />
          <FilterButton
            label="Unknown"
            value="unknown"
            currentFilter={filter}
            onClick={setFilter}
            color="#999"
          />
        </div>

        {/* Characters Grid */}
        {filteredCharacters.length > 0 ? (
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px'}}>
            {filteredCharacters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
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
