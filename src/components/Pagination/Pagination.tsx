import styles from './Pagination.module.css'

interface PaginationProps {
  page: number
  totalPages: number
  totalItems: number
  pageSize: number
  onPageChange: (page: number) => void
  onPrev: () => void
  onNext: () => void
}

function getPageNumbers(page: number, totalPages: number): number[] {
  const pages: number[] = []

  const maxVisible = 7
  if (totalPages <= maxVisible) {
    for (let i = 1; i <= totalPages; i += 1) pages.push(i)
    return pages
  }

  const start = Math.max(1, page - 2)
  const end = Math.min(totalPages, page + 2)

  if (start > 1) pages.push(1)
  if (start > 2) pages.push(-1)

  for (let i = start; i <= end; i += 1) {
    pages.push(i)
  }

  if (end < totalPages - 1) pages.push(-1)
  if (end < totalPages) pages.push(totalPages)

  return pages
}

export const Pagination = ({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPrev,
  onNext,
}: PaginationProps) => {
  const isFirst = page <= 1
  const isLast = page >= totalPages

  const pages = getPageNumbers(page, totalPages)

  const from = totalItems === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, totalItems)

  return (
    <div className={styles.root}>
      <div className={styles.side}>
        <button
          type="button"
          className={styles.button}
          onClick={onPrev}
          disabled={isFirst}
        >
          Prev
        </button>
        <button
          type="button"
          className={styles.button}
          onClick={onNext}
          disabled={isLast}
        >
          Next
        </button>
      </div>

      <div className={styles.pages}>
        {pages.map((p, index) =>
          p === -1 ? (
            <span key={`ellipsis-${index}`}>…</span>
          ) : (
            <button
              key={p}
              type="button"
              className={`${styles.pageButton} ${
                p === page ? styles.pageButtonActive : ''
              }`}
              onClick={() => onPageChange(p)}
            >
              {p}
            </button>
          ),
        )}
      </div>

      <div className={styles.side}>
        <span className={styles.summary}>
          Showing {from}–{to} of {totalItems}
        </span>
      </div>
    </div>
  )
}

export default Pagination

