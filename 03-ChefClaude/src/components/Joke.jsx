import { useState } from "react"

export default function Joke(props) {
  const [isShown, setIsShown] = useState(false)
  
  function toggle() {
    setIsShown(isShown => !isShown)
  }

  return (
    <div>
      {props.setup && <h3>{props.setup}</h3>}
      <p>{isShown && props.punchline}</p>
      <hr />
      <button onClick={toggle}>{isShown ? "Hide the punchline" : "Show the punchline"}</button>
    </div>
  )
}