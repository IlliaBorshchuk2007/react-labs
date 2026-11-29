import { useState } from 'react'
import HistoryButtons from './HistoryButtons.jsx'
import OrderDetails from './OrderDetails.jsx'
import OrderBoard from './OrderBoard.jsx'
import { useQueue } from '../model/queueContext.js'
import { selectOrder } from '../model/queueReducer.js'
export default function QueuePanel() {
  const [openedId, setOpenedId] = useState(null)
  const { queue } = useQueue()
  return (
    <main className="queue">
      <HistoryButtons />
      <OrderDetails
        order={selectOrder(queue, openedId)}
        onClose={() => setOpenedId(null)}
      />
      <OrderBoard onOpen={(order) => setOpenedId(order.id)} />
    </main>
  )
}
