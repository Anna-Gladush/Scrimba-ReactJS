import { useState } from "react"

const Challenge = () => {
  const [unreadMessages, setUnreadMessages] = useState(['a', 'b'])

  return (
    <div>
      {unreadMessages.length > 0 ? <h1>You have {unreadMessages.length} unread messages</h1> : <p>You have no unread messages</p>}
    </div>
  )
}

export default Challenge