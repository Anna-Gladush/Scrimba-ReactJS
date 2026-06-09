import Header from "./components/Header";
import Entry from "./components/Entry";
import * as data from "./data.js";

function App() {
  return (
    <>
      <Header />
      {data.default.map(article => {
        return (
          <Entry 
            key={article.id} 
            img={{
              src: article.img.src,
              alt: article.img.alt
            }} 
            title={article.title} 
            country={article.country} 
            googleMapsLink={article.googleMapsLink} 
            dates={article.dates} 
            text={article.text}
          />
        )
      })}
      
    </>
  )
}

export default App
