import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [state, setState] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <h1>Welcome to my website!</h1>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setState(!state)}
        >
          Hide/Show Text
        </button>
        {state && <p>Random text</p>}
      </section>
    </>
  )
}

export default App
