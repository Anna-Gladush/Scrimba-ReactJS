import { clsx } from 'clsx'
import { useState } from 'react'
import { languages } from "./languages.js"
import { getFarewellText, getRandomWord } from './utils.js'
import Confetti from "react-confetti"
import Header from "./components/Header"

/**
 * Backlog:
 * 
 *  ✅ Farewell messages in status section
 *  ✅ Disable the keyboard when the game is over
 *  ✅ Fix a11y issues
 *  ✅ Choose a random word from a list of words
 *  ✅ Make the New Game button reset the game
 *  ✅ Reveal what the word was if the user loses the game
 *  ✅ Confetti drop when the user wins
 * 
 */


function App() {
  // STATE
  const [currentWord, setCurrentWord] = useState(() => getRandomWord())
  const [guess, setGuess] = useState([])
  // DERIVED VALUES
  const wrongGuessCount = guess.filter(letter => !currentWord.includes(letter)).length

  const isGameWon = currentWord.split('').every(letter => guess.includes(letter))

  const isGameLost = wrongGuessCount >= (languages.length - 1) ? true : false

  const isGameOver = isGameLost || isGameWon

  const isLastGuessIncorrect = !currentWord.includes(guess[guess.length - 1])
  // STATIC VALUES
  const alphabet = "abcdefghijklmnopqrstuvwxyz"

  const reset = () => {
    setCurrentWord(getRandomWord())
    setGuess([])
  }

  const addGuessedLetter = (letter) => {
    setGuess(prevLetters => 
      prevLetters.includes(letter) ? prevLetters :
      [...prevLetters, letter]
    )
  }

  const languageElements = languages.map((lang, idx) => {
    const isLanguageLost = wrongGuessCount > idx
    const styles = {
      backgroundColor: lang.backgroundColor, color: lang.color
    }
    const className = clsx("chip", isLanguageLost && "lost")
    return (
      <span className={className} key={lang.name} style={styles}>{lang.name}</span>
    )
  })

  const wordElements = currentWord.split("").map((letter, id)=> {
    const shoulRevealLetter = isGameLost || guess.includes(letter)
    return (
      <span 
      key={id} 
      className={clsx(isGameLost && !guess.includes(letter) && "lost")}>
        {shoulRevealLetter ? letter.toUpperCase() : ""}
      </span>
    )
  })

  const keyboard = alphabet.split("").map((letter, id) => {

    const isGuessed = guess.includes(letter)
    const isCorrect = isGuessed && currentWord.includes(letter)
    const isWrong = isGuessed && !currentWord.includes(letter)

    const className = clsx({
      correct: isCorrect,
      wrong: isWrong
    })

    return (
      <button 
      key={id} 
      className={className} 
      onClick={() => addGuessedLetter(letter)}
      disabled={isGameOver}
      aria-disabled={guess.includes(letter)}
      aria-label={`Letter ${letter}`}
      >
        {letter.toUpperCase()}
      </button>
    )
  })

  const gameStatusClass = clsx("game-status", isGameLost && "lost", isGameWon && "won", (wrongGuessCount > 0 && !isGameOver) && "farewell")

  function renderGameStatus() {
    if (!isGameOver && isLastGuessIncorrect && wrongGuessCount > 0) {
      return <p className='farewell-message'>{getFarewellText(languages[wrongGuessCount - 1].name)}</p>
    }

    if (isGameWon) {
      return (
        <>
          <h2>You win!</h2>
          <p>Well done!🎉</p>
        </>
      )
    } 
    
    if(isGameLost) {
      return (
        <>
          <h2>Game Over!</h2>
          <p>You lose! Better start learning assembly</p>
        </>
      )
    }
    return null
  }



  return (
    <>
      {isGameWon 
        && 
      <Confetti 
        recycle={false}
        numberOfPieces={1000}
      />}
      <Header />
      <main>
        <section className={gameStatusClass} 
        aria-live='polite' 
        role="status"
        >
          {renderGameStatus()}
        </section>

        <section className="language-chips">
          { languageElements }
        </section>

        <section className='word'>
          {wordElements}
        </section>

        {/* Combined visually-hidden aria-live region for status updates */}
        <section className='sr-only' aria-live='polite' role="status">

          <p>
            {currentWord.includes(guess[guess.length - 1]) ? `Correct! The letter ${guess[guess.length - 1]} is in the word` : `Sorry, the letter ${guess[guess.length - 1]} is not in the word`}
            
            You have {languages.length - 1} attempts left
          </p>
          <p>Current word: {currentWord.split("").map(letter => {
            guess.includes(letter) ? letter + "." : "blank."
          }).join(" ")}</p>

        </section>

        <section className='keyboard'>
          {keyboard}
        </section>

        {isGameOver && <button className='new-game' onClick={reset}>New Game</button>}
      </main>
    </>
  )
}

export default App
