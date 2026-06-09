import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Challenge 1:
// const root = createRoot(document.getElementById('root'))
// root.render(<h1>Hello, React!</h1>)

// Challenge 2:
// createRoot(document.getElementById('root')).render(
//   <div>
//     <h2>Why I am exited to learn react:</h2>
//     <ul>
//       <li>It's easier to work with DOM</li>
//       <li>It's a popular framework, which can give opportunities for getting a job</li>
//     </ul>
//   </div>
// )

// LESSON 6 React.createElement()
// import { createElement } from 'react'

// const reactElement = createElement("h1", null, "Hello from createElement!")
// console.log(reactElement)
// createRoot(document.getElementById('root')).render(
//   reactElement
// )

// LESSON 7 JSX
// const reactElement = <h1>Hello from JSX</h1>
// console.log(reactElement)
// createRoot(document.getElementById('root')).render(
//   reactElement
// )

// Custom components
// import MainContent from './components/MainContent.jsx'
// createRoot(document.getElementById('root')).render(
//   <MainContent />
// )

// Challenge 3:
// const elem = document.createElement("h1");
// elem.textContent = "Hello, from vanillaJS";
// elem.className = "header";
// document.getElementById("root").appendChild(elem)

// Challenge 4:
// import { createRoot } from 'react-dom/client'
// createRoot(document.getElementById('root')).render(
//   <h1>Hello, Challenge 4</h1>
// )