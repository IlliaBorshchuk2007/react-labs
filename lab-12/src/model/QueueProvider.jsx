import { useReducer } from 'react'
import { QueueContext, QueueDispatchContext } from './queueContext.js'
import { createInitialState, queueReducer } from './queueReducer.js'
import { createHistory, withUndo } from './withUndo.js'
import { loadOrders } from '../data/orders.js'
const reducer = withUndo(queueReducer)
export default function QueueProvider({ children }) {
  const [history, dispatch] = useReducer(reducer, null, () =>
    createHistory(createInitialState(loadOrders())),
  )
  return (
    <QueueDispatchContext value={dispatch}>
      <QueueContext
        value={{
          queue: history.present,
          canUndo: history.past.length > 0,
          canRedo: history.future.length > 0,
        }}
      >
        {children}
      </QueueContext>
    </QueueDispatchContext>
  )
}
