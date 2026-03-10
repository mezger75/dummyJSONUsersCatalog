import type { User } from '../../types/user'
import styles from './UserCard.module.css'

interface UserCardProps {
  user: User
}

export const UserCard = ({ user }: UserCardProps) => {
  const fullName = `${user.firstName} ${user.lastName}`

  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <img
          src={user.image}
          alt={fullName}
          className={styles.avatar}
          loading="lazy"
        />
        <div className={styles.nameBlock}>
          <div className={styles.name}>{fullName}</div>
          <div className={styles.subtitle}>{user.email}</div>
        </div>
      </header>

      <div className={styles.meta}>
        <div className={styles.metaRow}>
          <span className={styles.metaLabel}>Username</span>
          <span className={styles.metaValue}>{user.username}</span>
        </div>
        <div className={styles.metaRow}>
          <span className={styles.metaLabel}>Phone</span>
          <span className={styles.metaValue}>{user.phone}</span>
        </div>
        <div className={styles.metaRow}>
          <span className={styles.metaLabel}>Age</span>
          <span className={styles.metaValue}>{user.age}</span>
        </div>
      </div>
    </article>
  )
}

export default UserCard

