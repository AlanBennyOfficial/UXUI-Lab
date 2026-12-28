import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  const [dark,  setDark] = useState(0)

  return (
    <div style={{
      backgroundColor:dark?"black":"white",
      color:dark?"white":"black",
      height:"100vh",
      textAlign:"center",
      paddingTop:"50px"
    }}>
      <h1>My Website</h1>
      <p>Welcome to my website!</p>
      <button onClick={() => setDark(!dark)}>
        {dark?"LightMode":"DarkMode"}
      </button>
    </div>
  )
}

export default App
