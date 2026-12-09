import { queryOptions } from '@tanstack/react-query'
import { fetchClient } from './fetchClient.js'
export const moviesQuery = () =>
  queryOptions({
    queryKey: ['movies'],
    queryFn: ({ signal }) => fetchClient.get('/movies', { signal }),
  })
export const movieQuery = (movieId) =>
  queryOptions({
    queryKey: ['movies', movieId],
    queryFn: ({ signal }) => fetchClient.get('/movies/' + movieId, { signal }),
  })
export const movieSessionsQuery = (movieId) =>
  queryOptions({
    queryKey: ['sessions', { movieId }],
    queryFn: ({ signal }) =>
      fetchClient.get('/sessions?movieId=' + encodeURIComponent(movieId), {
        signal,
      }),
  })
export const daySessionsQuery = (day) =>
  queryOptions({
    queryKey: ['sessions', { day }],
    queryFn: ({ signal }) =>
      fetchClient.get('/sessions?day=' + encodeURIComponent(day), { signal }),
  })
export const sessionQuery = (sessionId) =>
  queryOptions({
    queryKey: ['sessions', sessionId],
    queryFn: ({ signal }) =>
      fetchClient.get('/sessions/' + sessionId, { signal }),
    staleTime: 0,
  })
export const ticketsQuery = (email) =>
  queryOptions({
    queryKey: ['tickets', email],
    queryFn: ({ signal }) => fetchClient.get('/tickets', { signal }),
  })
