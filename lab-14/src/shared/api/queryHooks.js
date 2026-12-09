import { fetchClient } from './fetchClient.js'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useUser } from '../auth/session.js'
import {
  moviesQuery,
  movieQuery,
  movieSessionsQuery,
  daySessionsQuery,
  ticketsQuery,
  sessionQuery,
} from './queries.js'
export function useMovies() {
  return useQuery(moviesQuery())
}
export function useMovie(id) {
  return useQuery(movieQuery(id))
}
export function useMovieSessions(id) {
  return useQuery(movieSessionsQuery(id))
}
export function useDaySessions(day) {
  return useQuery(daySessionsQuery(day))
}
export function useTickets() {
  const user = useUser()
  return useQuery(ticketsQuery(user?.email))
}
export function useBooking(sessionId) {
  const client = useQueryClient()
  const session = useQuery(sessionQuery(sessionId))
  const book = useMutation({
    mutationFn: (seats) => fetchClient.post('/bookings', { sessionId, seats }),
    onSuccess: () => {
      void client.invalidateQueries({ queryKey: ['tickets'] })
      void client.invalidateQueries({ queryKey: ['sessions'] })
    },
    onError: (error) => {
      if (error.status === 409)
        void client.invalidateQueries({ queryKey: ['sessions'] })
    },
  })
  return { session, book }
}
