import Header from "./components/Header"
import Main from "./components/Main"
// import Card from "./components/Card"
// import Counter from "./components/Counter"
// import Form from "./components/Form"
// import Joke from "./components/Joke"
// import jokesData from "./assets/jokesData.js"
// import Challenge from "./components/Challenge"
// import Pads from "./components/Pads"

function App() {  
  
  return (
    <>
      <Header />
      <Main />
      {/* <div>
        {jokesData.map(joke => {
          return (
            <Joke 
              key={joke.id}
              setup={joke.setup} 
              punchline={joke.punchline} 
            />
          )
        })} 
      </div>*/}
    </>
  )
}

export default App
