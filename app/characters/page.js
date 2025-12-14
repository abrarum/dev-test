'use client';

import { useState, useEffect } from 'react';
import styles from './../../styles/Character.module.css';
import CharacterCard from '../../components/CharacterCard';
import { fetchCharacters } from '../../utils/api';

export default function CharactersPage() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    let isMounted = true; // prevent state update after unmount

    const loadCharacters = async () => {
      setLoading(true);
      setError(null);

      try {
        const url =
          filter === 'all'
            ? 'https://rickandmortyapi.com/api/character'
            : `https://rickandmortyapi.com/api/character/?status=${filter}`;

        const res = await fetch(url);

        if (!res.ok) {
          throw new Error('Failed to fetch characters');
        }

        const data = await res.json();

        if (isMounted) {
          setCharacters(data.results || []);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCharacters();

    return () => {
      isMounted = false;
    };
  }, [filter]);

  const handleFilterChange = (status) => setFilter(status);

  const filteredCharacters =
    filter === 'all'
      ? characters
      : characters.filter(char => char.status.toLowerCase() === filter);
  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>Rick & Morty Characters</h1>
      <p className={styles.pageDescription}>
        Explore characters from the Rick and Morty universe
      </p>

      <div className={styles.filterButtons}>
        <button
          className={`${styles.filterButton} ${styles.filterAll} ${filter === 'all' ? styles.active : ''}`}
          onClick={() => handleFilterChange('all')}
        >
          All Characters
        </button>

        <button
          className={`${styles.filterButton} ${styles.filterAlive} ${filter === 'alive' ? styles.active : ''}`}
          onClick={() => handleFilterChange('alive')}
        >
          Alive
        </button>

        <button
          className={`${styles.filterButton} ${styles.filterDead} ${filter === 'dead' ? styles.active : ''}`}
          onClick={() => handleFilterChange('dead')}
        >
          Dead
        </button>

        <button
          className={`${styles.filterButton} ${styles.filterUnknown} ${filter === 'unknown' ? styles.active : ''}`}
          onClick={() => handleFilterChange('unknown')}
        >
          Unknown
        </button>
      </div>


      {loading ? (
        <div className={styles.loading}>Loading characters...</div>
      ) : error ? (
        <div className={styles.error}>
          <h3>Error Loading Characters</h3>
          <p>{error}</p>
        </div>
      ) : filteredCharacters.length > 0 ? (
        <div className={styles.charactersGrid}>
          {filteredCharacters.map(character => {
            let statusColor;
            if (character.status === 'Alive') statusColor = '#00b300';
            else if (character.status === 'Dead') statusColor = '#cc0000';
            else statusColor = '#999';

            return (
              <CharacterCard
                key={character.id}
                character={character}
                styles={styles}
                statusColor={statusColor}
              />
            );
          })}
        </div>
      ) : (
        <div className={styles.noCharacters}>No characters found</div>
      )}
    </div>
  );
}
