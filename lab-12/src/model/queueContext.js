import { createContext, use } from 'react'
export const QueueContext = createContext(null)
export const QueueDispatchContext = createContext(null)
export function useQueue() {
  const value = use(QueueContext)
  if (value === null) throw new Error('useQueue requires <QueueProvider>')
  return value
}
export function useQueueDispatch() {
  const value = use(QueueDispatchContext)
  if (value === null)
    throw new Error('useQueueDispatch requires <QueueProvider>')
  return value
}
