import { useEffect, useRef, useState } from 'react'
import { useClient } from './client.js'
function useRequest(path) {
  const client = useClient()
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    client.get(path, { signal }).then(
      (data) => {
        if (!signal.aborted) setResult({ path, client, data, error: null })
      },
      (error) => {
        if (!signal.aborted) setResult({ path, client, error })
      },
    )
    return () => controller.abort()
  }, [client, path, attempt])
  const current =
    result?.path === path && result?.client === client ? result : null
  return {
    data: current?.data,
    isPending: !current,
    isError: !!current?.error,
    error: current?.error ?? null,
    refetch: () => setAttempt((n) => n + 1),
  }
}
export function useMovies() {
  return useRequest('/movies')
}
export function useMovie(id) {
  return useRequest('/movies/' + id)
}
export function useMovieSessions(id) {
  return useRequest('/sessions?movieId=' + encodeURIComponent(id))
}
export function useDaySessions(day) {
  return useRequest('/sessions?day=' + encodeURIComponent(day))
}
export function useTickets() {
  return useRequest('/tickets')
}
export function useBooking(sessionId) {
  const client = useClient()
  const session = useRequest('/sessions/' + sessionId)
  const [state, setState] = useState({
    isPending: false,
    isError: false,
    error: null,
  })
  const pending = useRef(false)
  async function mutate(seats, { onSuccess, onError } = {}) {
    if (pending.current) return
    pending.current = true
    setState({ isPending: true, isError: false, error: null })
    try {
      const data = await client.post('/bookings', { sessionId, seats })
      setState({ isPending: false, isError: false, error: null })
      onSuccess?.(data)
    } catch (error) {
      setState({ isPending: false, isError: true, error })
      if (error.status === 409) session.refetch()
      onError?.(error)
    } finally {
      pending.current = false
    }
  }
  return { session, book: { ...state, mutate } }
}
