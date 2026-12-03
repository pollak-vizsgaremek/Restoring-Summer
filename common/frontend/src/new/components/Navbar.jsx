import { useEffect, useState } from 'react'
import logo from '../../../../../project_assets/logo.png'
import './Navbar.css'
import { isLoggedIn } from '../../main.jsx'

const navigationItems = [
  { label: 'Home', href: '/', id: 'home' },
  { label: 'Games', href: '/games', id: 'games' },
  { label: 'Profile', href: '/profile', id: 'profile', auth: true },
  { label: 'Leaderboards', href: '/leaderboards', id: 'leaderboards' },
]

async function logout() {
  try {
    await fetch('/api/reg/logout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    }).then((response) => {
      window.location.href = '/'
    })
  } catch (error) {
    console.error('Error during logout:', error)
  }
}

function Navbar({ activePage = 'home' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [loggedIn, setLoggedIn] = useState(false)

  useEffect(() => {
    isLoggedIn().then(setLoggedIn)
  }, [])

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a className="navbar__brand" href="/" aria-label="RestoringSummer home">
          <img className="navbar__brand-logo" src={logo} alt="" />
          <span>
            Restoring<span className="navbar__brand-accent">Summer</span>
          </span>
        </a>

        <button
          className="navbar__menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="primary-navigation"
          className={`navbar__links${menuOpen ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
          {navigationItems.filter((item) => !item.auth || loggedIn).map((item) => (
            <a
              key={item.id}
              className={`navbar__link${activePage === item.id ? ' is-active' : ''}`}
              href={item.href}
              aria-current={activePage === item.id ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          {loggedIn && (
            <a
              className={`navbar__link${activePage === 'login' ? ' is-active' : ''}`}
              href="#"
              aria-current={activePage === 'login' ? 'page' : undefined}
              onClick={async() => {
                await logout();
                setMenuOpen(false);
              }}
            >
              Logout
            </a>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Navbar