export default function UserCard({ user, styles }) {
  return (
    <div key={user.id} className={styles.userCard}>
      <div className={styles.userHeader}>
        <h3 className={styles.userName}>{user.name}</h3>
        <div className={styles.userUsername}>@{user.username}</div>
      </div>

      <div className={styles.userInfo}>
        <div className={styles.userInfoItem}><strong>Email:</strong> {user.email}</div>
        <div className={styles.userInfoItem}><strong>Phone:</strong> {user.phone}</div>
        <div className={styles.userInfoItem}><strong>Website:</strong> {user.website}</div>
      </div>

      <div className={styles.userCompany}>
        <div className={styles.userCompanyName}><strong>Company:</strong> {user.company.name}</div>
        <div className={styles.userCompanyPhrase}>&ldquo;{user.company.catchPhrase}&rdquo;</div>
      </div>

      <a href={`/users/${user.id}`} className={styles.userLink}>View Details →</a>
    </div>
  );
}
