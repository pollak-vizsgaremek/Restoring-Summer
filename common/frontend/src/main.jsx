import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import Games from './new/games/Games.jsx'
import Game from './new/games/Game.jsx'
import Home from './new/Home.jsx'
import Profile from './new/profile/Profile.jsx'
import Leaderboard from './new/leaderboard/Leaderboard.jsx'

const pages = {
  '/': Home,
  '/games': Games,
  '/game': Game,
  '/profile': Profile,
  '/login': Home,
  '/logout': Home,
  '/leaderboards': Leaderboard,
}

const path = window.location.pathname.replace(/\/+$/, '') || '/'
const Page = pages[path] || Home

export async function isLoggedIn() {
  try {
    const response = await fetch('/api/users/me', {
      method: 'GET',
      credentials: 'include',
    })

    return response.ok
  } catch {
    return false
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
