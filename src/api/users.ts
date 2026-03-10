 import type { UsersResponse } from '../types/user'

const API_BASE_URL = 'https://dummyjson.com'

interface ListUsersParams {
  limit?: number
  skip?: number
}

interface SearchUsersParams extends ListUsersParams {
  q: string
}

async function request<T>(input: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${input}`, init)

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  return (await response.json()) as T
}

export async function getUsers(params: ListUsersParams = {}, signal?: AbortSignal): Promise<UsersResponse> {
  const searchParams = new URLSearchParams()

  if (typeof params.limit === 'number') {
    searchParams.set('limit', String(params.limit))
  }

  if (typeof params.skip === 'number') {
    searchParams.set('skip', String(params.skip))
  }

  const query = searchParams.toString()
  const path = query ? `/users?${query}` : '/users'

  return request<UsersResponse>(path, { signal })
}

export async function searchUsers(params: SearchUsersParams, signal?: AbortSignal): Promise<UsersResponse> {
  const searchParams = new URLSearchParams()

  searchParams.set('q', params.q)

  if (typeof params.limit === 'number') {
    searchParams.set('limit', String(params.limit))
  }

  if (typeof params.skip === 'number') {
    searchParams.set('skip', String(params.skip))
  }

  const query = searchParams.toString()
  const path = `/users/search?${query}`

  return request<UsersResponse>(path, { signal })
}

