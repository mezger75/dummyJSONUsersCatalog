import { useEffect, useMemo, useState } from 'react'
import { getUsers, searchUsers } from '../api/users'
import type { User } from '../types/user'

const DEFAULT_PAGE_SIZE = 10
const SEARCH_DEBOUNCE_MS = 400

interface UseUsersCatalogOptions {
  pageSize?: number
}

interface UseUsersCatalogResult {
  users: User[]
  total: number
  page: number
  pageSize: number
  totalPages: number
  searchQuery: string
  isLoading: boolean
  error: string | null
  setPage: (page: number) => void
  goToNextPage: () => void
  goToPrevPage: () => void
  setSearchQuery: (value: string) => void
}

export function useUsersCatalog(
  options: UseUsersCatalogOptions = {},
): UseUsersCatalogResult {
  const initialPageSize = options.pageSize ?? DEFAULT_PAGE_SIZE

  const [users, setUsers] = useState<User[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [pageSize] = useState(initialPageSize)
  const [searchQuery, setSearchQueryState] = useState('')
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(total / pageSize) || 1),
    [total, pageSize],
  )

  const setSearchQuery = (value: string) => {
    setSearchQueryState(value)
    setPage(1)
  }

  const goToNextPage = () => {
    setPage((prev) => Math.min(prev + 1, totalPages))
  }

  const goToPrevPage = () => {
    setPage((prev) => Math.max(prev - 1, 1))
  }

  useEffect(() => {
    const handle = window.setTimeout(() => {
      setDebouncedSearchQuery(searchQuery.trim())
    }, SEARCH_DEBOUNCE_MS)

    return () => {
      window.clearTimeout(handle)
    }
  }, [searchQuery])

  useEffect(() => {
    let isCancelled = false
    const controller = new AbortController()

    const load = async () => {
      setIsLoading(true)
      setError(null)

      const skip = (page - 1) * pageSize

      try {
        const response =
          debouncedSearchQuery.length > 0
            ? await searchUsers({
                q: debouncedSearchQuery,
                limit: pageSize,
                skip,
              }, controller.signal)
            : await getUsers({
                limit: pageSize,
                skip,
              }, controller.signal)

        if (isCancelled) return

        setUsers(response.users)
        setTotal(response.total)

        const nextTotalPages = Math.max(
          1,
          Math.ceil(response.total / pageSize) || 1,
        )
        if (page > nextTotalPages) {
          setPage(nextTotalPages)
        }
      } catch (err) {
        if (isCancelled) return
        if (controller.signal.aborted) return

        const message =
          err instanceof Error ? err.message : 'Unknown error while loading users'
        setError(message)
        setUsers([])
        setTotal(0)
      } finally {
        if (!isCancelled) {
          setIsLoading(false)
        }
      }
    }

    load()

    return () => {
      isCancelled = true
      controller.abort()
    }
  }, [page, pageSize, debouncedSearchQuery])

  return {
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
  }
}

