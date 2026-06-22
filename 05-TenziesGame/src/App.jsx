import { useState, useRef, useEffect } from 'react'
import Die from "./components/Die"
import { nanoid } from "nanoid"
import Confetti from 'react-confetti'

function App() {
  const generateAllNewDice = () => {
    const arr = [];
    for (let i = 10; i > 0; i--) {
      const num = Math.floor(Math.random() * (6 - 1 + 1) + 1)
      arr.push({
        value: num, 
        isHeld: false,
        id: nanoid()
      })
    }
    return arr
  }
  // STATES
  const [dice, setDice] = useState(() => generateAllNewDice())
  const buttonRef = useRef(null)
  
  let gameWon = dice.every(die => die.isHeld) && 
  dice.every(die => die.value === dice[0].value)
  
  const reRoll = () => {
    gameWon ? (setDice(generateAllNewDice()) && !gameWon) :
    setDice(prevDice => prevDice.map(die => {
      return die.isHeld ? die : {...die, value: Math.floor(Math.random() * (6 - 1 + 1) + 1)}
    }))
  }

  const hold = (id) => {
    setDice(prevDice => prevDice.map(die => {
      return die.id === id ? {...die, isHeld: !die.isHeld} : die
    }))
  }

  const diceList = dice.map(die => {
    return (
      <Die 
        key={die.id} 
        value={die.value} 
        isHeld={die.isHeld}
        hold={() => hold(die.id)}
      />
    )
  })

  useEffect(() => {if (gameWon) {
    buttonRef.current.focus()
  }}, [gameWon])

  return (
    <>
      <main>
        {gameWon && <Confetti />}
        <div aria-live='polite'>
          {gameWon && <p className='sr-only'>Congratulations! You won! Press "New Game" to start again.</p>}
          </div>
        <h1 className='title'>Tenzies</h1>
        <p className='instructions'>Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
        <div className="dice-container">
          {diceList}          
        </div>
        <button className='roll' onClick={reRoll} ref={buttonRef}>{ gameWon ? 'New Game' : 'Roll' }</button>
      </main>
    </>
  )
}

export default App
