export default function CharacterCard({ character, styles, statusColor }) {
    return (
        <div key={character.id} className={styles.characterCard}>
            <img
                src={character.image}
                alt={character.name}
                className={styles.characterImage}
            />
            <div className={styles.characterContent}>
                <h3 className={styles.characterName}>{character.name}</h3>
                <div>
                    <span
                        className={styles.statusBadge}
                        style={{ backgroundColor: statusColor }}
                    >
                        {character.status}
                    </span>
                </div>
                <div className={styles.characterMeta}>
                    <strong>Species:</strong> {character.species}
                </div>
                {character.type && (
                    <div className={styles.characterMeta}>
                        <strong>Type:</strong> {character.type}
                    </div>
                )}
                <div className={styles.characterMeta}>
                    <strong>Gender:</strong> {character.gender}
                </div>
                <div className={styles.characterMeta}>
                    <strong>Origin:</strong> {character.origin.name}
                </div>
                <div className={styles.characterMeta}>
                    <strong>Location:</strong> {character.location.name}
                </div>
            </div>
        </div>
    )
}