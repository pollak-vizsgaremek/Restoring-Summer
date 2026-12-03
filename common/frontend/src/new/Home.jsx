import { useState } from 'react'
import './Home.css'
import Register from './components/Register'
import Login from './components/Login'
import Navbar from './components/Navbar'

function Home() {
  return (
    <>
    <Navbar activePage="home" />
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

export default Home