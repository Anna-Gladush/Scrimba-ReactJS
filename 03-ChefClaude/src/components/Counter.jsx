import { useState } from "react"

const Counter = () => {
  const [counter, setCounter] = useState(0)

  function subtract() {
    setCounter(prevCounter => prevCounter - 1)
  }

  function add() {
    setCounter(prevCounter => prevCounter + 1)
  }

  return (
    <main className="container">
      <h1>How many times will Bob say "state" in this section?</h1>
      <div className="counter">
        <button className="minus" aria-label="Decrease count" onClick={subtract}>-</button>
        <h2 className="count">{counter}</h2>
        <button className="plus" aria-label="Increase count" onClick={add}>+</button>
      </div>
    </main>
  )
}

export default Counter