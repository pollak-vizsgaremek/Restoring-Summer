import './Games.css'
import Navbar from '../components/Navbar'
import GameCard from '../components/Game/GameCard'

function Games() {
  return (
    <>
      <Navbar activePage="games" />
      <div id="games-page">
        <h1><a href="/games/1">Postah</a></h1>


          <iframe src="public/postah/index.html" frameborder="0" width="1024" height="540"></iframe>

      </div>
    </>
  )
}

export default Games