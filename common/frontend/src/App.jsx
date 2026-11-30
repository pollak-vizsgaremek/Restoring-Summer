import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div id="greetings">
        <h1>hi</h1>
        <img src="https://media.tenor.com/FBjJTyS789wAAAAi/noob-roblox.gif" alt="wave.gif" id="wave-gif"/>
      </div>
      <div id="register-card">
        <h1>Register</h1>
        <form id="register-form">
          <p><b>Email address</b></p>
          <input type="email" placeholder="example@example.com"/><br/><br/>
          <p><b>Username</b></p>
          <input type="text" placeholder="GameCreator01"/><br/><br/>
          <p><b>Password</b></p>
          <input type="password" placeholder="securepassword123"/>
        </form>
      </div>
    </>
  )
}

export default App