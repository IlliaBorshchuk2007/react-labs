import { useState } from 'react'
import { StopListContext } from './stopListContext.js'
export default function StopListProvider({ children }) {
  const [stopped, setStopped] = useState([])
  function toggle(name) {
    setStopped((previous) =>
      previous.includes(name)
        ? previous.filter((item) => item !== name)
        : [...previous, name],
    )
  }
  return (
    <StopListContext value={{ stopped, toggle }}>{children}</StopListContext>
  )
}
