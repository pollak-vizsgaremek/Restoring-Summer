import { useState } from 'react'
import logo from '../../../../../project_assets/logo.png'
import './Navbar.css'

const navigationItems = [
  { label: 'Home', href: '/', id: 'home' },
  { label: 'Games', href: '/games', id: 'games' },
  { label: 'Profile', href: '/profile', id: 'profile' },
  { label: 'Leaderboards', href: '/leaderboards', id: 'leaderboards' },
]

function Navbar({ activePage = 'home' }) {
  const [menuOpen, setMenuOpen] = useState(false)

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
          {navigationItems.map((item) => (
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
        </nav>
      </div>
    </header>
  )
}

export default Navbar