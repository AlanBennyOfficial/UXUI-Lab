import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// first react app
// function App() {
//   return (
//     <div>
//       <h2>Welcome to React</h2>
//       <p>Hello, React!</p>
//     </div>
//   )
// }


// code given in theory class
function App() {
  const [name, setName] = useState('');

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h1>Hello, {name ? name : 'Stranger'}!</h1>
    </div>
  )
}

export default App;
