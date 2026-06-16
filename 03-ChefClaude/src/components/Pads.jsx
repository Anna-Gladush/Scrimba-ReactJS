import { useState } from "react"
import padsData from "../assets/pads.js"
import Pad from "./Pad"

export default function Pads({darkMode = false}) {
    const [pads, setPads] = useState(padsData)
    const styles = {
      backgroundColor: darkMode ? "#222222" : "#cccccc",
    }
    
    function handleClick(id) {
      // map over pads array and if the current item has the same id as the one passed to this function, then flip its "on" value 

      setPads(prevPads => prevPads.map(item => {
        return item.id === id ? {...item, on: !item.on} : item
      }))
      
    }

    return (
        <main>
            <div className="pad-container">
                {pads.map(pad => {
                  return (
                    <Pad key={pad.id} id={pad.id} color={pad.color} on={pad.on} handleClick={handleClick} />
                  )
                })}
            </div>
        </main>
    )
}