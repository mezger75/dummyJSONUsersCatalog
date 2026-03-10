import type { User } from '../../types/user'
import { UserCard } from '../UserCard/UserCard'
import styles from './UsersList.module.css'

interface UsersListProps {
  users: User[]
  isLoading: boolean
}

export const UsersList = ({ users, isLoading }: UsersListProps) => {
  if (isLoading && users.length === 0) {
    return (
      <div className={styles.skeletonGrid}>
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className={styles.skeletonCard}>
            <div className={styles.skeletonAvatarAndText}>
              <div className={styles.skeletonAvatar} />
              <div style={{ flex: 1 }}>
                <div
                  className={`${styles.skeletonLine} ${styles.skeletonLineMedium}`}
                  style={{ marginBottom: 6 }}
                />
                <div
                  className={`${styles.skeletonLine} ${styles.skeletonLineShort}`}
                />
              </div>
            </div>

            <div className={styles.skeletonMeta}>
              <div
                className={`${styles.skeletonLine} ${styles.skeletonLineFull}`}
              />
              <div
                className={`${styles.skeletonLine} ${styles.skeletonLineMedium}`}
              />
              <div
                className={`${styles.skeletonLine} ${styles.skeletonLineShort}`}
              />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (!isLoading && users.length === 0) {
    return <div className={styles.empty}>No users found for current filters.</div>
  }

  return (
    <div className={styles.root}>
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  )
}

export default UsersList

