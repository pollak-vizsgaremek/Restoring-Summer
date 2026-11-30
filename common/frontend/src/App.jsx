import { useState } from 'react'
import './App.css'
import Register from './Register'
import Login from './Login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div id="greetings">
        <h1>hi</h1>
        <img src="https://media.tenor.com/FBjJTyS789wAAAAi/noob-roblox.gif" alt="wave.gif" id="wave-gif"/>
      </div>
      {/* remélem az id-vel problémázik a két css, hiába van megadva, hogy a login a login.css-t használja, és a register a register.css-t használja */}
      <Register />
      <br/>
      <Login />
    </>
  )
}

export default App