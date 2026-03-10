import { useUsersCatalog } from '../../hooks/useUsersCatalog'
import { Pagination } from '../../components/Pagination/Pagination'
import { SearchBar } from '../../components/SearchBar/SearchBar'
import { UsersList } from '../../components/UsersList/UsersList'
import styles from './UsersPage.module.css'

export const UsersPage = () => {
  const {
    users,
    total,
    page,
    pageSize,
    totalPages,
    searchQuery,
    isLoading,
    error,
    setPage,
    goToNextPage,
    goToPrevPage,
    setSearchQuery,
  } = useUsersCatalog()

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>User catalog</h1>
          <p className={styles.subtitle}>
            Browse and search users fetched from DummyJSON API.
          </p>
        </header>

        <main className={styles.content}>
          <div className={styles.toolbar}>
            <div className={styles.toolbarRow}>
              <SearchBar
                value={searchQuery}
                placeholder="Search by name…"
                onChange={setSearchQuery}
              />
            </div>
            <div className={styles.toolbarRow}>
              <span className={styles.toolbarLabel}>
                {isLoading ? 'Loading…' : `Total users: ${total}`}
              </span>
            </div>
          </div>

          {error && <div className={styles.error}>{error}</div>}

          <UsersList users={users} isLoading={isLoading} />

          <Pagination
            page={page}
            totalPages={totalPages}
            totalItems={total}
            pageSize={pageSize}
            onPageChange={setPage}
            onPrev={goToPrevPage}
            onNext={goToNextPage}
          />
        </main>
      </div>
    </div>
  )
}

export default UsersPage

