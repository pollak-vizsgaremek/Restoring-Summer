import './Games.css'
import Navbar from '../components/Navbar'
import GameCard from '../components/Game/GameCard'

function Games() {
  return (
    <>
      <Navbar activePage="games" />
      <div id="games-page">
        <h1><a href="/games/1">Postah</a></h1>
      </div>
    </>
  )
}

export default Games