import { useState, useEffect } from "react";

export default function WindowTracker() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)
  const [show, setShow] = useState(true)

  function toggle() {
    setShow(prev => !prev)
  }

  useEffect(() => {
    window.addEventListener("resize", () => {
      setWindowWidth(window.innerWidth)
    })
  }, [])

  return (
    <>
      <button onClick={toggle}>Toggle WindowTracker</button>
      {show && <h1>Window width: {windowWidth}</h1>}

    </>
  )
}