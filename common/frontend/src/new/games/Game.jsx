import './Games.css'
import Navbar from '../components/Navbar'
import GameCard from '../components/Game/GameCard'

function Games() {
  return (
    <>
      <Navbar activePage="games" />
      <div id="games-page">
        <GameCard />
      </div>
    </>
  )
}

export default Games